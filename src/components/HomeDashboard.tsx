import { useState } from "react";
import {
  Mic,
  ChevronRight,
  IndianRupee,
  Wrench,
  CheckCircle2,
  HelpCircle,
  X,
  BarChart3,
  Smartphone,
  Scissors,
  Bike,
  Footprints,
  Recycle,
  Layers,
} from "lucide-react";
import { JobCard, JobsFilter, LanguageCode, ScreenName, TradePreset } from "../types";
import {
  SIMULATED_VOICE_SAMPLES,
  Strings,
  TRADE_VOICE_SAMPLES,
  getTradeLabel,
} from "../i18n";
import { formatINR, formatShortDate, getLocalIsoDate } from "../utils/format";
import { StatusIndicator } from "./StatusIndicator";

interface HomeDashboardProps {
  jobs: JobCard[];
  t: Strings;
  language: LanguageCode;
  activeTrade: TradePreset;
  shopName: string;
  onChangeTrade: (trade: TradePreset) => void;
  onStartVoice: (prefillPhrase?: string) => void;
  onOpenJob: (jobId: string) => void;
  onOpenJobsWithFilter: (filter: JobsFilter) => void;
  onOpenDailyCash: () => void;
  onNavigate: (screen: ScreenName) => void;
}

const TRADE_OPTIONS: { id: TradePreset; icon: typeof Layers }[] = [
  { id: "All", icon: Layers },
  { id: "Mobile Repair", icon: Smartphone },
  { id: "Tailor", icon: Scissors },
  { id: "Mechanic", icon: Bike },
  { id: "Cobbler", icon: Footprints },
  { id: "Scrap Dealer", icon: Recycle },
];

export function HomeDashboard({
  jobs,
  t,
  language,
  activeTrade,
  shopName,
  onChangeTrade,
  onStartVoice,
  onOpenJob,
  onOpenJobsWithFilter,
  onOpenDailyCash,
}: HomeDashboardProps) {
  const [showHelpModal, setShowHelpModal] = useState(false);
  const todayIso = getLocalIsoDate(0);

  const scopedJobs =
    activeTrade === "All"
      ? jobs
      : jobs.filter((j) => j.shopCategory === activeTrade);

  const todaysJobsCount = scopedJobs.filter(
    (j) => j.createdDate === todayIso || j.deliveryDate === todayIso
  ).length;

  const pendingPaymentsTotal = scopedJobs.reduce((sum, j) => sum + j.balanceDue, 0);
  const readyForPickupCount = scopedJobs.filter((j) => j.status === "Ready").length;

  const recentJobs = scopedJobs.slice(0, 6);

  const tipPhrases =
    language === "en" && activeTrade !== "All"
      ? TRADE_VOICE_SAMPLES[activeTrade]
      : SIMULATED_VOICE_SAMPLES[language] ?? SIMULATED_VOICE_SAMPLES.en;

  return (
    <div className="space-y-6">
      {/* Greeting + Primary Voice CTA */}
      <section className="rounded-3xl bg-blue-950 text-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-sm text-blue-200 font-medium">
              {shopName} <span aria-hidden="true">·</span>{" "}
              {activeTrade === "All" ? "Main Market" : getTradeLabel(activeTrade, t)}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {t.greeting}
            </h1>
            <p className="text-sm sm:text-base text-blue-100/90 max-w-md pt-1">
              {t.tapToSpeakHint}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowHelpModal(true)}
              className="min-h-[52px] px-4 py-3 rounded-2xl bg-blue-900/80 hover:bg-blue-800 border border-blue-700/70 text-blue-50 font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
            >
              <HelpCircle className="w-4 h-4 text-orange-300 shrink-0" aria-hidden="true" />
              <span>{t.helpTipsBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onStartVoice()}
              className="w-full sm:w-auto min-h-[60px] px-7 py-4 rounded-2xl bg-orange-600 hover:bg-orange-500 active:scale-[0.98] text-white font-display font-bold text-lg flex items-center justify-center gap-3 shadow-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
            >
              <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Mic className="w-5 h-5 text-white" aria-hidden="true" />
              </span>
              <span>{t.tapToSpeak}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Trade Preset Switcher */}
      <section aria-label="Shop trade presets" className="flex items-center gap-2 overflow-x-auto pb-1">
        {TRADE_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const isActive = activeTrade === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeTrade(opt.id)}
              className={`min-h-[42px] px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                isActive
                  ? "bg-blue-900 text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{getTradeLabel(opt.id, t)}</span>
            </button>
          );
        })}
      </section>

      {/* Summary Cards */}
      <section aria-label="Shop summary" className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
        <button
          type="button"
          onClick={() => onOpenJobsWithFilter("all")}
          className="text-left bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-4 sm:p-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-slate-600">{t.todaysJobs}</span>
            <Wrench className="w-4 h-4 text-blue-800 shrink-0" aria-hidden="true" />
          </div>
          <p className="font-display text-3xl font-bold text-slate-900 tabular-nums mt-2">
            {todaysJobsCount}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenJobsWithFilter("pending_payment")}
          className="text-left bg-white border border-slate-200 hover:border-orange-300 rounded-2xl p-4 sm:p-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-slate-600">{t.pendingPayments}</span>
            <IndianRupee className="w-4 h-4 text-orange-600 shrink-0" aria-hidden="true" />
          </div>
          <p className="font-display text-3xl font-bold text-orange-700 tabular-nums mt-2">
            {formatINR(pendingPaymentsTotal)}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenJobsWithFilter("ready")}
          className="text-left bg-white border border-slate-200 hover:border-emerald-300 rounded-2xl p-4 sm:p-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-slate-600">{t.readyForPickup}</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
          </div>
          <p className="font-display text-3xl font-bold text-emerald-700 tabular-nums mt-2">
            {readyForPickupCount}
          </p>
        </button>
      </section>

      {/* Recent Job Cards + Daily Cash Report Trigger */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-slate-900">{t.recentJobCards}</h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenDailyCash}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 text-sm font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <BarChart3 className="w-4 h-4 text-blue-800" aria-hidden="true" />
              <span>{t.dailyCashBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenJobsWithFilter("all")}
              className="min-h-[40px] px-2 text-sm font-semibold text-blue-800 hover:text-blue-950 flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-lg whitespace-nowrap"
            >
              <span>{t.viewAll}</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {recentJobs.map((job) => (
            <button
              key={job.id}
              type="button"
              onClick={() => onOpenJob(job.id)}
              className="w-full text-left bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-4 sm:p-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-slate-900 truncate">
                    {job.customerName}
                  </p>
                  <p className="text-sm text-slate-700 mt-0.5 line-clamp-1">{job.itemService}</p>
                </div>
                <StatusIndicator status={job.status} t={t} />
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
                <span className="truncate">
                  {job.shopCategory} <span aria-hidden="true">·</span>{" "}
                  {formatShortDate(job.deliveryDate)}
                </span>
                <span className="text-sm font-bold tabular-nums shrink-0 text-slate-900">
                  {job.balanceDue > 0 ? (
                    <span className="text-orange-700">
                      {t.dueLabel} {formatINR(job.balanceDue)}
                    </span>
                  ) : (
                    <span className="text-emerald-700">{t.paidInFull}</span>
                  )}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Help & Tips Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl p-6 space-y-5 shadow-xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {t.voiceHelpModalTitle}
                </h2>
                <p className="text-sm text-slate-600 mt-1">{t.voiceHelpSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer shrink-0"
                aria-label={t.cancelLabel}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {tipPhrases.map((phrase, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setShowHelpModal(false);
                    onStartVoice(phrase);
                  }}
                  className="w-full text-left rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 p-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-semibold text-slate-900">
                      “{phrase}”
                    </p>
                    <p className="text-xs font-medium text-blue-800 mt-1">
                      {t.tapPhraseToUse}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setShowHelpModal(false);
                onStartVoice();
              }}
              className="w-full min-h-[52px] rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-display font-bold text-base flex items-center justify-center gap-2 cursor-pointer"
            >
              <Mic className="w-5 h-5" aria-hidden="true" />
              <span>{t.tapToSpeak}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
