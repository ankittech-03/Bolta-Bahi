import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Mic, Square, Sparkles, AlertCircle, Loader2 } from "lucide-react";
import { LanguageCode } from "../types";
import { LANGUAGES, SIMULATED_VOICE_SAMPLES, Strings } from "../i18n";

interface VoiceEntryScreenProps {
  t: Strings;
  language: LanguageCode;
  initialTranscript?: string;
  isSubmitting: boolean;
  errorMessage: string | null;
  onBack: () => void;
  onCreateJobFromTranscript: (transcript: string) => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function VoiceEntryScreen({
  t,
  language,
  initialTranscript = "",
  isSubmitting,
  errorMessage,
  onBack,
  onCreateJobFromTranscript,
}: VoiceEntryScreenProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState(initialTranscript);
  const [usedSimulation, setUsedSimulation] = useState(Boolean(initialTranscript));
  const [sampleIndex, setSampleIndex] = useState(0);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const simTimerRef = useRef<number | null>(null);
  const manualStopRef = useRef(false);

  const samples = SIMULATED_VOICE_SAMPLES[language] ?? SIMULATED_VOICE_SAMPLES.en;
  const speechLocale = LANGUAGES.find((l) => l.code === language)?.speechLocale ?? "en-IN";

  useEffect(() => {
    return () => {
      if (simTimerRef.current) window.clearTimeout(simTimerRef.current);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore cleanup errors
        }
      }
    };
  }, []);

  const runSimulatedDictation = () => {
    const phrase = samples[sampleIndex % samples.length];
    setSampleIndex((prev) => prev + 1);
    setUsedSimulation(true);
    setIsRecording(true);
    setTranscript("");

    const words = phrase.split(" ");
    let currentIndex = 0;

    const step = () => {
      currentIndex += 1;
      setTranscript(words.slice(0, currentIndex).join(" "));
      if (currentIndex < words.length) {
        simTimerRef.current = window.setTimeout(step, 120);
      } else {
        simTimerRef.current = window.setTimeout(() => {
          setIsRecording(false);
        }, 300);
      }
    };

    simTimerRef.current = window.setTimeout(step, 260);
  };

  const handleMicToggle = () => {
    if (isSubmitting) return;

    if (isRecording) {
      manualStopRef.current = true;
      if (simTimerRef.current) {
        window.clearTimeout(simTimerRef.current);
        simTimerRef.current = null;
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore stop error
        }
      }
      setIsRecording(false);
      return;
    }

    manualStopRef.current = false;
    const SpeechRecCtor =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike })
        .webkitSpeechRecognition;

    if (!SpeechRecCtor) {
      runSimulatedDictation();
      return;
    }

    try {
      const recognition = new SpeechRecCtor();
      recognition.lang = speechLocale;
      recognition.interimResults = true;
      recognition.continuous = false;

      let receivedSpeech = false;

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        receivedSpeech = true;
        setUsedSimulation(false);
        const parts: string[] = [];
        for (let i = 0; i < event.results.length; i++) {
          parts.push(event.results[i][0].transcript);
        }
        setTranscript(parts.join(" ").trim());
      };

      recognition.onerror = () => {
        setIsRecording(false);
        if (!receivedSpeech && !manualStopRef.current) {
          runSimulatedDictation();
        }
      };

      recognition.onend = () => {
        setIsRecording(false);
        if (!receivedSpeech && !manualStopRef.current) {
          runSimulatedDictation();
        }
      };

      recognitionRef.current = recognition;
      setUsedSimulation(false);
      setIsRecording(true);
      recognition.start();
    } catch {
      runSimulatedDictation();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transcript.trim() || isSubmitting) return;
    onCreateJobFromTranscript(transcript.trim());
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3 rounded-xl text-slate-700 hover:bg-slate-200/70 flex items-center gap-2 text-sm font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.backLabel}</span>
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-7 text-center">
        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
            {t.speakNaturally}
          </h1>
          <p className="text-sm text-slate-600">
            {isRecording ? t.listeningText : t.tapMicToStart}
          </p>
        </div>

        {/* Large Central Microphone Button */}
        <div className="relative flex flex-col items-center justify-center py-4">
          <div className="relative flex items-center justify-center w-40 h-40">
            {isRecording && (
              <>
                <span
                  aria-hidden="true"
                  className="motion-safe-animate absolute inset-0 rounded-full bg-orange-500/20 animate-ping"
                />
                <span
                  aria-hidden="true"
                  className="motion-safe-animate absolute inset-3 rounded-full bg-orange-500/25 animate-pulse"
                />
              </>
            )}

            <button
              type="button"
              onClick={handleMicToggle}
              aria-label={isRecording ? t.tapMicToStop : t.tapToSpeak}
              className={`relative z-10 w-28 h-28 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-700 ${
                isRecording
                  ? "bg-orange-600 text-white"
                  : "bg-blue-900 hover:bg-blue-800 text-white"
              }`}
            >
              {isRecording ? (
                <Square className="w-10 h-10 fill-current" aria-hidden="true" />
              ) : (
                <Mic className="w-12 h-12" aria-hidden="true" />
              )}
            </button>
          </div>

          {isRecording && (
            <div className="flex items-center justify-center gap-1.5 h-6 mt-2" aria-hidden="true">
              {[0.5, 0.9, 1, 0.7, 0.95, 0.6, 0.85].map((scale, idx) => (
                <span
                  key={idx}
                  style={{ animationDelay: `${idx * 90}ms`, transform: `scaleY(${scale})` }}
                  className="motion-safe-animate w-1.5 h-5 bg-orange-600 rounded-full animate-pulse"
                />
              ))}
            </div>
          )}
        </div>

        {/* Transcribed Voice Message & Typed Input Fallback */}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="voice-transcript" className="text-sm font-semibold text-slate-800">
                {transcript ? t.transcribedMessage : t.typedFallbackLabel}
              </label>
              {usedSimulation && (
                <span className="text-xs text-slate-500">{t.simulatedBanner}</span>
              )}
            </div>

            <textarea
              id="voice-transcript"
              rows={3}
              value={transcript}
              onChange={(e) => {
                setUsedSimulation(false);
                setTranscript(e.target.value);
              }}
              placeholder={t.typedFallbackPlaceholder}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 focus:bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            />
          </div>

          {/* Quick Demo Voice Samples */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500">{t.trySampleVoice}</p>
            <div className="flex flex-wrap gap-2">
              {samples.map((sample, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setUsedSimulation(true);
                    setTranscript(sample);
                  }}
                  className="text-left text-xs font-medium text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl px-3 py-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  “{sample}”
                </button>
              ))}
            </div>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="rounded-2xl bg-red-50 border border-red-200 p-3.5 flex items-start gap-2.5 text-sm text-red-800"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={!transcript.trim() || isSubmitting}
            className="w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-display font-bold text-base flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                <span>{t.creatingJobCard}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" aria-hidden="true" />
                <span>{t.createJobCard}</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
