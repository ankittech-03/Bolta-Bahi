import { useState } from "react";
import { Check, Copy, Download, X } from "lucide-react";
import { JobCard, ShopCategory } from "../types";
import { Strings } from "../i18n";
import { exportJobsToCsv, formatINR, getLocalIsoDate } from "../utils/format";

interface DailyCashModalProps {
  jobs: JobCard[];
  shopName: string;
  t: Strings;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function DailyCashModal({
  jobs,
  shopName,
  t,
  onClose,
  onNotify,
}: DailyCashModalProps) {
  const [copied, setCopied] = useState(false);
  const todayIso = getLocalIsoDate(0);

  const todaysJobs = jobs.filter((j) => j.createdDate === todayIso);
  const activePool = todaysJobs.length > 0 ? todaysJobs : jobs;

  const billedToday = activePool.reduce((sum, j) => sum + j.totalPrice, 0);
  const collectedToday = activePool.reduce((sum, j) => sum + j.advancePaid, 0);
  const totalPendingAll = jobs.reduce((sum, j) => sum + j.balanceDue, 0);

  const categories: ShopCategory[] = [
    "Mobile Repair",
    "Tailor",
    "Mechanic",
    "Cobbler",
    "Scrap Dealer",
  ];

  const tradeCounts = categories.map((cat) => {
    const matching = jobs.filter((j) => j.shopCategory === cat);
    return {
      category: cat,
      count: matching.length,
      billed: matching.reduce((s, j) => s + j.totalPrice, 0),
    };
  });

  const summaryText = [
    `${shopName} — Daily Report (${todayIso})`,
    `${t.billedToday}: ${formatINR(billedToday)}`,
    `${t.collectedToday}: ${formatINR(collectedToday)}`,
    `${t.pendingTotalLabel}: ${formatINR(totalPendingAll)}`,
    `Total Active Jobs: ${jobs.filter((j) => j.status !== "Delivered").length}`,
  ].join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      onNotify("Daily summary copied");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleExportCsv = () => {
    exportJobsToCsv(jobs);
    onNotify("CSV report downloaded");
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-blue-800">{shopName}</p>
            <h2 className="font-display text-xl font-bold text-slate-900 mt-0.5">
              {t.dailyCashTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer shrink-0"
            aria-label={t.cancelLabel}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Key Cash Figures */}
        <div className="grid grid-cols-3 gap-2.5 tabular-nums">
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5">
            <p className="text-xs font-medium text-slate-600">{t.billedToday}</p>
            <p className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-1">
              {formatINR(billedToday)}
            </p>
          </div>
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5">
            <p className="text-xs font-medium text-emerald-800">{t.collectedToday}</p>
            <p className="font-display text-lg sm:text-xl font-bold text-emerald-700 mt-1">
              {formatINR(collectedToday)}
            </p>
          </div>
          <div className="rounded-2xl bg-orange-50 border border-orange-200 p-3.5">
            <p className="text-xs font-medium text-orange-900">{t.pendingTotalLabel}</p>
            <p className="font-display text-lg sm:text-xl font-bold text-orange-700 mt-1">
              {formatINR(totalPendingAll)}
            </p>
          </div>
        </div>

        {/* Breakdown by Trade */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-800">{t.byTradeLabel}</h3>
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
            {tradeCounts.map((item) => (
              <div
                key={item.category}
                className="flex items-center justify-between px-4 py-2.5 bg-white text-sm"
              >
                <span className="font-medium text-slate-800">
                  {item.category} <span className="text-slate-400">·</span>{" "}
                  <span className="text-slate-500 tabular-nums">{item.count}</span>
                </span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {formatINR(item.billed)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Export & Copy */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>{t.copied}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>{t.copySummaryBtn}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{t.exportCsvBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
