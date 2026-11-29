import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const PARSE_TIMEOUT_MS = 7500;
const TTS_TIMEOUT_MS = 4500;

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in environment variables.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      const err = new Error(`${label} timed out after ${ms}ms`);
      (err as Error & { isTimeout?: boolean }).isTimeout = true;
      reject(err);
    }, ms);

    promise
      .then((val) => {
        clearTimeout(timer);
        resolve(val);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

const app = express();
app.use(express.json({ limit: "1mb" }));

app.post("/api/parse-job", async (req, res) => {
  try {
    const { transcript, language, todayIso, existingCustomers, activeTrade } = req.body ?? {};

    if (!transcript || typeof transcript !== "string" || !transcript.trim()) {
      res.status(400).json({ error: "Please provide a spoken or typed job description." });
      return;
    }

    const ai = getGeminiClient();
    const referenceDate =
      typeof todayIso === "string" && /^\d{4}-\d{2}-\d{2}$/.test(todayIso)
        ? todayIso
        : new Date().toISOString().slice(0, 10);

    const customerContext = Array.isArray(existingCustomers)
      ? existingCustomers
          .slice(0, 10)
          .map((c: { name?: string; phone?: string }) => `${c.name ?? ""}:${c.phone ?? ""}`)
          .join("; ")
      : "";

    const tradeHint =
      typeof activeTrade === "string" && activeTrade !== "All" ? activeTrade : "";

    const systemInstruction = [
      "Parse Indian small repair shop voice input (English, Hindi, Hinglish, Tamil, Marathi, Bengali, Telugu) into structured job card JSON.",
      `Today: ${referenceDate}. Resolve relative days (today, tomorrow, kal, Friday, etc.) to YYYY-MM-DD; default +2 days if omitted.`,
      "Write itemService concisely in simple English/Hinglish (e.g. 'Redmi screen repair', 'Kurta stitching').",
      "Reuse known customer phoneNumber if name matches; else empty string.",
      "INR pricing: if both total & advance stated, use both. If only advance stated, set priceEstimated=true and estimate realistic totalPrice >= advancePaid. If one price stated without 'advance', treat as totalPrice and advancePaid=0.",
      tradeHint ? `Shop trade preset is '${tradeHint}'; prefer it unless input clearly indicates another trade.` : "",
      "Default status to 'In Progress' unless 'ready' or 'delivered' is stated.",
    ]
      .filter(Boolean)
      .join(" ");

    const userPrompt = [
      `Lang: ${typeof language === "string" ? language : "en"}`,
      customerContext ? `Customers: ${customerContext}` : "",
      `Input: "${transcript.trim()}"`,
    ]
      .filter(Boolean)
      .join(" | ");

    const response = await withTimeout(
      ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: userPrompt,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              customerName: { type: Type.STRING },
              phoneNumber: { type: Type.STRING },
              itemService: { type: Type.STRING },
              shopCategory: { type: Type.STRING },
              totalPrice: { type: Type.NUMBER },
              advancePaid: { type: Type.NUMBER },
              deliveryDate: { type: Type.STRING },
              status: { type: Type.STRING },
              priceEstimated: { type: Type.BOOLEAN },
              notes: { type: Type.STRING },
            },
            required: [
              "customerName",
              "phoneNumber",
              "itemService",
              "shopCategory",
              "totalPrice",
              "advancePaid",
              "deliveryDate",
              "status",
              "priceEstimated",
              "notes",
            ],
          },
        },
      }),
      PARSE_TIMEOUT_MS,
      "Flash AI parser"
    );

    const rawText = (response.text ?? "{}").trim();
    const parsed = JSON.parse(rawText) as Record<string, unknown>;

    const totalPrice = Math.max(0, Math.round(Number(parsed.totalPrice) || 0));
    const advancePaid = Math.min(totalPrice, Math.max(0, Math.round(Number(parsed.advancePaid) || 0)));
    const validCategories = [
      "Mobile Repair",
      "Tailor",
      "Mechanic",
      "Cobbler",
      "Scrap Dealer",
      "General Repair",
    ];
    const shopCategory = validCategories.includes(String(parsed.shopCategory))
      ? String(parsed.shopCategory)
      : tradeHint && validCategories.includes(tradeHint)
        ? tradeHint
        : "General Repair";

    const validStatuses = ["In Progress", "Ready", "Delivered"];
    const status = validStatuses.includes(String(parsed.status))
      ? String(parsed.status)
      : "In Progress";

    const deliveryDate =
      typeof parsed.deliveryDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(parsed.deliveryDate)
        ? parsed.deliveryDate
        : referenceDate;

    res.json({
      customerName: String(parsed.customerName || "Walk-in Customer").trim(),
      phoneNumber: String(parsed.phoneNumber || "").trim(),
      itemService: String(parsed.itemService || transcript.trim()).trim(),
      shopCategory,
      totalPrice,
      advancePaid,
      balanceDue: Math.max(0, totalPrice - advancePaid),
      deliveryDate,
      status,
      priceEstimated: Boolean(parsed.priceEstimated),
      notes: String(parsed.notes || "").trim(),
    });
  } catch (error) {
    const isTimeout = Boolean((error as Error & { isTimeout?: boolean })?.isTimeout);
    if (isTimeout) {
      console.warn(`/api/parse-job exceeded ${PARSE_TIMEOUT_MS}ms; signaling quick-draft fallback.`);
      res.status(200).json({ timedOut: true });
      return;
    }

    console.error("Error in /api/parse-job:", error);
    let message = "Unable to process voice note with Gemini Flash right now.";
    if (error instanceof Error && error.message) {
      try {
        const parsedErr = JSON.parse(error.message) as { error?: { message?: string } };
        message = parsedErr.error?.message || error.message;
      } catch {
        message = error.message;
      }
    }
    res.status(500).json({ error: message, timedOut: false });
  }
});

app.post("/api/tts", async (req, res) => {
  try {
    const { text } = req.body ?? {};
    if (!text || typeof text !== "string" || !text.trim()) {
      res.status(400).json({ error: "Text is required for speech read-back." });
      return;
    }

    const ai = getGeminiClient();
    const response = await withTimeout(
      ai.models.generateContent({
        model: "gemini-3.8-flash-lite-tts",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: text.trim().slice(0, 350),
                speechMetadata: {
                  style: "Warm, clear, friendly Indian shop assistant",
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: "Kore" },
            },
          },
        },
      }),
      TTS_TIMEOUT_MS,
      "Flash TTS"
    );

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      res.status(502).json({ error: "No audio returned by TTS model." });
      return;
    }

    res.json({ audioBase64: base64Audio, mimeType: "audio/wav" });
  } catch (error) {
    const isTimeout = Boolean((error as Error & { isTimeout?: boolean })?.isTimeout);
    if (isTimeout) {
      console.warn(`/api/tts exceeded ${TTS_TIMEOUT_MS}ms; falling back to browser speech.`);
      res.status(200).json({ timedOut: true });
      return;
    }
    res.status(500).json({
      error: error instanceof Error ? error.message : "TTS failed",
      timedOut: false,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Bolta Bahi server running at http://localhost:${PORT}`);
  });
}

startServer();
