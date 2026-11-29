import { CustomerRecord, JobCard, ShopCategory, TradePreset } from "../types";

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function getLocalIsoDate(offsetDays = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatShortDate(isoDate: string): string {
  if (!isoDate) return "—";
  const today = getLocalIsoDate(0);
  const tomorrow = getLocalIsoDate(1);
  if (isoDate === today) return "Today";
  if (isoDate === tomorrow) return "Tomorrow";

  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(date.getTime())) return isoDate;

  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function sanitizePhoneForLink(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildCustomersFromJobs(jobs: JobCard[]): CustomerRecord[] {
  const map = new Map<string, CustomerRecord>();

  for (const job of jobs) {
    const cleanPhone = job.phoneNumber.replace(/\D/g, "").slice(-10);
    const key = cleanPhone || job.customerName.trim().toLowerCase();
    const existing = map.get(key);

    if (!existing) {
      map.set(key, {
        key,
        name: job.customerName,
        phoneNumber: job.phoneNumber,
        totalJobs: 1,
        activeJobs: job.status === "Delivered" ? 0 : 1,
        pendingBalance: job.balanceDue,
        totalSpent: job.totalPrice,
        lastJobDate: job.createdDate,
        jobs: [job],
      });
    } else {
      existing.totalJobs += 1;
      if (job.status !== "Delivered") existing.activeJobs += 1;
      existing.pendingBalance += job.balanceDue;
      existing.totalSpent += job.totalPrice;
      if (!existing.phoneNumber && job.phoneNumber) {
        existing.phoneNumber = job.phoneNumber;
      }
      if (job.createdDate > existing.lastJobDate) {
        existing.lastJobDate = job.createdDate;
      }
      existing.jobs.push(job);
    }
  }

  return Array.from(map.values()).sort((a, b) => {
    if (b.pendingBalance !== a.pendingBalance) {
      return b.pendingBalance - a.pendingBalance;
    }
    return b.lastJobDate.localeCompare(a.lastJobDate);
  });
}

export function buildUpiUri(job: JobCard, shopName: string, upiId: string): string {
  const cleanUpi = upiId.trim() || "anilrepair@upi";
  const amount = Math.max(0, Math.round(job.balanceDue));
  const params = new URLSearchParams({
    pa: cleanUpi,
    pn: shopName.trim() || "Anil Repair & Services",
    cu: "INR",
    tn: `${job.jobNumber} - ${job.itemService}`.slice(0, 50),
  });
  if (amount > 0) {
    params.set("am", String(amount));
  }
  return `upi://pay?${params.toString()}`;
}

export function exportJobsToCsv(jobs: JobCard[], filePrefix = "bolta-bahi-daily-report") {
  const headers = [
    "Job Number",
    "Date",
    "Customer Name",
    "Phone Number",
    "Trade",
    "Item / Service",
    "Total (INR)",
    "Advance Paid (INR)",
    "Balance Due (INR)",
    "Delivery Date",
    "Status",
  ];

  const escapeCell = (val: string | number) => {
    const str = String(val ?? "").replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = jobs.map((j) => [
    j.jobNumber,
    j.createdDate,
    j.customerName,
    j.phoneNumber || "",
    j.shopCategory,
    j.itemService,
    j.totalPrice,
    j.advancePaid,
    j.balanceDue,
    j.deliveryDate,
    j.status,
  ]);

  const csvContent =
    "\uFEFF" +
    [headers, ...rows].map((row) => row.map(escapeCell).join(",")).join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filePrefix}-${getLocalIsoDate(0)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Transparent local quick-draft parser used ONLY when Gemini Flash exceeds its 4s timeout.
 */
export function buildTimeoutQuickDraft(
  transcript: string,
  activeTrade: TradePreset,
  existingCustomers: { name: string; phone: string }[]
): {
  customerName: string;
  phoneNumber: string;
  itemService: string;
  shopCategory: ShopCategory;
  totalPrice: number;
  advancePaid: number;
  balanceDue: number;
  deliveryDate: string;
  status: "In Progress" | "Ready" | "Delivered";
  priceEstimated: boolean;
} {
  const cleaned = transcript.trim();
  const lower = cleaned.toLowerCase();

  // Extract customer name (handle "add job for Ramesh..." or "Ramesh, ...")
  let customerName = "Walk-in Customer";
  const forMatch = cleaned.match(/(?:add\s+job\s+for|for|customer)\s+([A-Za-z\u0900-\u0D7F]+(?:\s+[A-Za-z\u0900-\u0D7F]+)?)/i);
  if (forMatch?.[1]) {
    customerName = forMatch[1].replace(/[,.].*$/, "").trim();
  } else {
    const firstChunk = cleaned.split(/[,،|।-]/)[0]?.trim() ?? "";
    const firstWords = firstChunk.split(/\s+/).slice(0, 2).join(" ");
    if (firstWords && !/\d/.test(firstWords)) {
      customerName = firstWords;
    }
  }
  customerName = customerName.charAt(0).toUpperCase() + customerName.slice(1);

  const matchedCustomer = existingCustomers.find((c) =>
    c.name.toLowerCase().includes(customerName.toLowerCase())
  );

  // Extract money values
  const advanceMatch = cleaned.match(/(?:₹|rs\.?\s*)?(\d{2,6})\s*(?:rupees|rs|₹)?\s*(?:advance|adv|एडवांस|அட்வான்ஸ்|ॲडव्हान्स|অগ্রিম|అడ్వాన్స్)/i);
  const totalMatch = cleaned.match(/(?:total|कुल|மொத்தம்|एकूण|মোট|మొత్తం)?\s*(?:₹|rs\.?\s*)?(\d{2,6})\s*(?:rupees|rs|₹)?/i);

  let advancePaid = advanceMatch ? Number(advanceMatch[1]) : 0;
  let totalPrice = totalMatch ? Number(totalMatch[1]) : 0;
  let priceEstimated = false;

  if (advancePaid > 0 && (totalPrice === 0 || totalPrice === advancePaid)) {
    totalPrice = Math.max(advancePaid * 2, advancePaid + 500);
    priceEstimated = true;
  } else if (totalPrice === 0) {
    totalPrice = 500;
    priceEstimated = true;
  }
  advancePaid = Math.min(totalPrice, advancePaid);

  // Category inference
  let shopCategory: ShopCategory =
    activeTrade !== "All" ? (activeTrade as ShopCategory) : "General Repair";
  if (/screen|phone|redmi|samsung|vivo|oppo|mobile|battery|charging/i.test(lower)) {
    shopCategory = "Mobile Repair";
  } else if (/kurta|blouse|suit|salwar|saree|stitch|tailor|alter/i.test(lower)) {
    shopCategory = "Tailor";
  } else if (/bike|activa|scooter|brake|clutch|oil|engine|service/i.test(lower)) {
    shopCategory = "Mechanic";
  } else if (/shoe|sandal|chappal|sole|polish|cobbler|leather/i.test(lower)) {
    shopCategory = "Cobbler";
  } else if (/scrap|copper|iron|battery|wire|raddi|kabaad/i.test(lower)) {
    shopCategory = "Scrap Dealer";
  }

  // Delivery date inference
  let offsetDays = 2;
  if (/today|आज|இன்று|आजच|আজ|ఈ రోజు/i.test(lower)) {
    offsetDays = 0;
  } else if (/tomorrow|kal|कल|நாளை|उद्या|কাল|రేపు/i.test(lower)) {
    offsetDays = 1;
  } else {
    const weekdays = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    const todayIdx = new Date().getDay();
    for (let i = 0; i < weekdays.length; i++) {
      if (lower.includes(weekdays[i])) {
        const diff = (i - todayIdx + 7) % 7;
        offsetDays = diff === 0 ? 7 : diff;
        break;
      }
    }
  }

  const status = /\bready\b/i.test(lower) && !/ready\s+(on|by|today|tomorrow|friday|monday|tuesday|wednesday|thursday|saturday|sunday)/i.test(lower)
    ? "Ready"
    : "In Progress";

  return {
    customerName,
    phoneNumber: matchedCustomer?.phone || "",
    itemService: cleaned,
    shopCategory,
    totalPrice,
    advancePaid,
    balanceDue: Math.max(0, totalPrice - advancePaid),
    deliveryDate: getLocalIsoDate(offsetDays),
    status,
    priceEstimated,
  };
}
