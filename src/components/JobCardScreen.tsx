import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  ExternalLink,
  IndianRupee,
  Loader2,
  MessageCircle,
  Phone,
  QrCode,
  Square,
  Volume2,
  X,
} from "lucide-react";
import { JobCard, JobStatus, LanguageCode } from "../types";
import {
  LANGUAGES,
  Strings,
  buildReadAloudConfirmation,
  buildWhatsAppMessage,
} from "../i18n";
import { formatINR, formatShortDate, sanitizePhoneForLink } from "../utils/format";
import { StatusIndicator } from "./StatusIndicator";
import { ReceiptQrModal } from "./ReceiptQrModal";

interface JobCardScreenProps {
  job: JobCard;
  t: Strings;
  language: LanguageCode;
  shopName: string;
  upiId: string;
  onBack: () => void;
  onUpdateJob: (updated: JobCard) => void;
  onNotify: (message: string) => void;
}

export function JobCardScreen({
  job,
  t,
  language,
  shopName,
  upiId,
  onBack,
  onUpdateJob,
  onNotify,
}: JobCardScreenProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editCustomerName, setEditCustomerName] = useState(job.customerName);
  const [editPhone, setEditPhone] = useState(job.phoneNumber);
  const [editService, setEditService] = useState(job.itemService);
  const [editTotal, setEditTotal] = useState(String(job.totalPrice));
  const [editAdvance, setEditAdvance] = useState(String(job.advancePaid));
  const [editDeliveryDate, setEditDeliveryDate] = useState(job.deliveryDate);

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState(String(job.balanceDue));

  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [job.id]);

  const stopSpeech = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsLoadingAudio(false);
  };

  const speakWithBrowserFallback = (text: string) => {
    if (!("speechSynthesis" in window)) {
      setIsSpeaking(false);
      onNotify("Audio playback is not supported in this browser");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const locale = LANGUAGES.find((l) => l.code === language)?.speechLocale ?? "en-IN";
    utterance.lang = locale;
    utterance.rate = 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleReadAloud = async () => {
    if (isSpeaking || isLoadingAudio) {
      stopSpeech();
      return;
    }

    const spokenText = buildReadAloudConfirmation(job, language);
    setIsLoadingAudio(true);

    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 4800);
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: spokenText, language }),
        signal: controller.signal,
      });
      window.clearTimeout(timer);

      if (!response.ok) {
        throw new Error("TTS fallback");
      }

      const data = (await response.json()) as {
        audioBase64?: string;
        mimeType?: string;
        timedOut?: boolean;
      };
      if (data.timedOut || !data.audioBase64) {
        throw new Error("Empty TTS");
      }

      const audio = new Audio(`data:${data.mimeType || "audio/wav"};base64,${data.audioBase64}`);
      audioRef.current = audio;
      audio.onended = () => setIsSpeaking(false);
      audio.onerror = () => speakWithBrowserFallback(spokenText);
      setIsLoadingAudio(false);
      setIsSpeaking(true);
      await audio.play();
    } catch {
      setIsLoadingAudio(false);
      speakWithBrowserFallback(spokenText);
    }
  };

  const handleStatusChange = (status: JobStatus) => {
    onUpdateJob({ ...job, status });
    onNotify(`${job.customerName} — ${status}`);
  };

  const handleMarkReady = () => {
    handleStatusChange("Ready");
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const total = Math.max(0, Math.round(Number(editTotal) || 0));
    const advance = Math.min(total, Math.max(0, Math.round(Number(editAdvance) || 0)));
    onUpdateJob({
      ...job,
      customerName: editCustomerName.trim() || job.customerName,
      phoneNumber: editPhone.trim(),
      itemService: editService.trim() || job.itemService,
      totalPrice: total,
      advancePaid: advance,
      balanceDue: Math.max(0, total - advance),
      deliveryDate: editDeliveryDate || job.deliveryDate,
      priceEstimated: false,
      quickDraft: false,
    });
    setIsEditing(false);
    onNotify("Job card updated");
  };

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const paidNow = Math.max(0, Math.round(Number(paymentAmount) || 0));
    if (paidNow <= 0) return;

    const newAdvance = Math.min(job.totalPrice, job.advancePaid + paidNow);
    const newBalance = Math.max(0, job.totalPrice - newAdvance);

    onUpdateJob({
      ...job,
      advancePaid: newAdvance,
      balanceDue: newBalance,
    });
    setShowPaymentModal(false);
    onNotify(`Recorded ${formatINR(paidNow)} from ${job.customerName}`);
  };

  const whatsappText = buildWhatsAppMessage(job, language, shopName);
  const phoneForWa = sanitizePhoneForLink(job.phoneNumber);
  const whatsappUrl = phoneForWa
    ? `https://wa.me/${phoneForWa}?text=${encodeURIComponent(whatsappText)}`
    : `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

  const handleCopyWhatsApp = async () => {
    try {
      await navigator.clipboard.writeText(whatsappText);
      setCopiedWhatsApp(true);
      window.setTimeout(() => setCopiedWhatsApp(false), 1800);
    } catch {
      setCopiedWhatsApp(false);
    }
  };

  const statuses: { value: JobStatus; label: string }[] = [
    { value: "In Progress", label: t.statusInProgress },
    { value: "Ready", label: t.statusReady },
    { value: "Delivered", label: t.statusDelivered },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3 rounded-xl text-slate-700 hover:bg-slate-200/70 flex items-center gap-2 text-sm font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.backLabel}</span>
        </button>

        {!isEditing && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReadAloud}
              className={`min-h-[44px] px-3.5 rounded-xl border text-sm font-semibold flex items-center gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                isSpeaking
                  ? "bg-orange-600 border-orange-600 text-white"
                  : "bg-white border-slate-200 hover:bg-slate-50 text-blue-900"
              }`}
            >
              {isLoadingAudio ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : isSpeaking ? (
                <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{isSpeaking ? t.speakingLabel : t.readAloud}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowReceiptModal(true)}
              className="min-h-[44px] px-3.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-sm font-semibold flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              <QrCode className="w-4 h-4 text-blue-800" aria-hidden="true" />
              <span>{t.receiptQrBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setEditCustomerName(job.customerName);
                setEditPhone(job.phoneNumber);
                setEditService(job.itemService);
                setEditTotal(String(job.totalPrice));
                setEditAdvance(String(job.advancePaid));
                setEditDeliveryDate(job.deliveryDate);
                setIsEditing(true);
              }}
              className="min-h-[44px] px-3.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              <Edit3 className="w-4 h-4" aria-hidden="true" />
              <span>{t.editLabel}</span>
            </button>
          </div>
        )}
      </div>

      {/* Timeout Quick-Draft Notice */}
      {job.quickDraft && !isEditing && (
        <div className="rounded-2xl bg-blue-50 border border-blue-200 px-4 py-3 text-sm text-blue-950">
          {t.quickDraftNotice}
        </div>
      )}

      {/* Estimated Price Notice */}
      {job.priceEstimated && !job.quickDraft && !isEditing && (
        <div className="rounded-2xl bg-orange-50 border border-orange-200 px-4 py-3 text-sm text-orange-900">
          {t.estimatedPriceNote}
        </div>
      )}

      {/* Main Job Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 space-y-6">
        {isEditing ? (
          <form onSubmit={handleSaveEdit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {t.customerDetails}
                </label>
                <input
                  type="text"
                  value={editCustomerName}
                  onChange={(e) => setEditCustomerName(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 py-2 text-base text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  placeholder="+91 98..."
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 py-2 text-base text-slate-900 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                {t.serviceDetails}
              </label>
              <input
                type="text"
                value={editService}
                onChange={(e) => setEditService(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 py-2 text-base text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {t.totalCost} (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={editTotal}
                  onChange={(e) => setEditTotal(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 py-2 text-base text-slate-900 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {t.advancePaid} (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={editAdvance}
                  onChange={(e) => setEditAdvance(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 py-2 text-base text-slate-900 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {t.deliveryDate}
                </label>
                <input
                  type="date"
                  value={editDeliveryDate}
                  onChange={(e) => setEditDeliveryDate(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 py-2 text-base text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                {t.saveChanges}
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                {t.cancelLabel}
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Customer & Job Meta */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-slate-500">
                  {job.jobNumber} <span aria-hidden="true">·</span> {job.shopCategory}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {job.customerName}
                </h1>
                {job.phoneNumber ? (
                  <a
                    href={`tel:${job.phoneNumber.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:text-blue-950 pt-1 tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>{job.phoneNumber}</span>
                  </a>
                ) : (
                  <p className="text-sm text-slate-500 pt-1">Phone number not added</p>
                )}
              </div>

              <StatusIndicator status={job.status} t={t} size="md" />
            </div>

            {/* Service & Delivery */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div>
                <p className="text-xs font-semibold text-slate-500">{t.serviceDetails}</p>
                <p className="text-lg font-semibold text-slate-900 mt-1">{job.itemService}</p>
                {job.notes && <p className="text-sm text-slate-600 mt-1">{job.notes}</p>}
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-700 pt-1">
                <Calendar className="w-4 h-4 text-blue-800 shrink-0" aria-hidden="true" />
                <span className="font-medium">{t.deliveryDate}:</span>
                <span className="font-bold text-slate-900">{formatShortDate(job.deliveryDate)}</span>
              </div>
            </div>

            {/* Money Breakdown */}
            <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-slate-50 p-3.5 sm:p-4">
                <p className="text-xs font-medium text-slate-600">{t.totalCost}</p>
                <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 tabular-nums mt-1">
                  {formatINR(job.totalPrice)}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3.5 sm:p-4">
                <p className="text-xs font-medium text-slate-600">{t.advancePaid}</p>
                <p className="font-display text-xl sm:text-2xl font-bold text-emerald-700 tabular-nums mt-1">
                  {formatINR(job.advancePaid)}
                </p>
              </div>
              <div
                className={`rounded-2xl p-3.5 sm:p-4 ${
                  job.balanceDue > 0 ? "bg-orange-50" : "bg-emerald-50"
                }`}
              >
                <p className="text-xs font-medium text-slate-700">{t.balanceDue}</p>
                <p
                  className={`font-display text-xl sm:text-2xl font-bold tabular-nums mt-1 ${
                    job.balanceDue > 0 ? "text-orange-700" : "text-emerald-700"
                  }`}
                >
                  {formatINR(job.balanceDue)}
                </p>
              </div>
            </div>

            {/* Status Segmented Selector */}
            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <p className="text-xs font-semibold text-slate-600">{t.statusLabel}</p>
              <div className="grid grid-cols-3 gap-1.5 p-1.5 bg-slate-100 rounded-2xl">
                {statuses.map((s) => {
                  const active = job.status === s.value;
                  return (
                    <button
                      key={s.value}
                      type="button"
                      onClick={() => handleStatusChange(s.value)}
                      className={`min-h-[44px] px-2 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 whitespace-nowrap truncate ${
                        active
                          ? "bg-blue-900 text-white shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => {
                  setCopiedWhatsApp(false);
                  setShowWhatsAppModal(true);
                }}
                className="min-h-[50px] px-4 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.sendWhatsApp}</span>
              </button>

              <button
                type="button"
                onClick={handleMarkReady}
                disabled={job.status === "Ready"}
                className="min-h-[50px] px-4 py-3 rounded-2xl bg-blue-900 hover:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.markReady}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPaymentAmount(String(job.balanceDue > 0 ? job.balanceDue : 0));
                  setShowPaymentModal(true);
                }}
                disabled={job.balanceDue === 0}
                className="min-h-[50px] px-4 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 disabled:bg-slate-200 disabled:text-slate-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <IndianRupee className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{job.balanceDue === 0 ? t.paidInFull : t.recordPayment}</span>
              </button>
            </div>
          </>
        )}
      </div>

      {/* Record Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-slate-900">
                {t.paymentModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setShowPaymentModal(false)}
                className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label={t.cancelLabel}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmPayment} className="space-y-4">
              <div>
                <label htmlFor="payment-input" className="block text-sm font-medium text-slate-700 mb-1.5">
                  {t.amountToRecord}
                </label>
                <input
                  id="payment-input"
                  type="number"
                  min={1}
                  max={job.balanceDue}
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  className="w-full min-h-[52px] rounded-2xl border border-slate-300 px-4 py-3 text-2xl font-display font-bold text-slate-900 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                  required
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentAmount(String(job.balanceDue))}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs font-semibold cursor-pointer tabular-nums"
                >
                  {t.fullBalanceBtn} ({formatINR(job.balanceDue)})
                </button>
                {[200, 500].map(
                  (preset) =>
                    preset < job.balanceDue && (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setPaymentAmount(String(preset))}
                        className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold cursor-pointer tabular-nums"
                      >
                        {formatINR(preset)}
                      </button>
                    )
                )}
              </div>

              <button
                type="submit"
                className="w-full min-h-[52px] rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-display font-bold text-base cursor-pointer"
              >
                {t.confirmPayment}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* WhatsApp Update Modal */}
      {showWhatsAppModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-slate-900">
                {t.whatsappModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setShowWhatsAppModal(false)}
                className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label={t.cancelLabel}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-slate-800 whitespace-pre-line leading-relaxed">
              {whatsappText}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCopyWhatsApp}
                className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                {copiedWhatsApp ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{t.copyMessage}</span>
                  </>
                )}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                <span>{t.openWhatsApp}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Receipt & UPI QR Modal */}
      {showReceiptModal && (
        <ReceiptQrModal
          job={job}
          shopName={shopName}
          upiId={upiId}
          language={language}
          t={t}
          onClose={() => setShowReceiptModal(false)}
        />
      )}
    </div>
  );
}
