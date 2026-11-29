import { useMemo, useState } from "react";
import { Search, Plus, ChevronRight } from "lucide-react";
import { JobCard, JobsFilter } from "../types";
import { Strings } from "../i18n";
import { formatINR, formatShortDate } from "../utils/format";
import { StatusIndicator } from "./StatusIndicator";

interface JobsScreenProps {
  jobs: JobCard[];
  t: Strings;
  activeFilter: JobsFilter;
  onChangeFilter: (filter: JobsFilter) => void;
  onOpenJob: (jobId: string) => void;
  onStartVoice: () => void;
}

export function JobsScreen({
  jobs,
  t,
  activeFilter,
  onChangeFilter,
  onOpenJob,
  onStartVoice,
}: JobsScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filters: { id: JobsFilter; label: string }[] = [
    { id: "all", label: t.filterAll },
    { id: "in_progress", label: t.filterInProgress },
    { id: "ready", label: t.filterReady },
    { id: "pending_payment", label: t.filterPendingPayment },
  ];

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return jobs.filter((job) => {
      if (activeFilter === "in_progress" && job.status !== "In Progress") return false;
      if (activeFilter === "ready" && job.status !== "Ready") return false;
      if (activeFilter === "pending_payment" && job.balanceDue <= 0) return false;

      if (!q) return true;
      return (
        job.customerName.toLowerCase().includes(q) ||
        job.phoneNumber.toLowerCase().includes(q) ||
        job.itemService.toLowerCase().includes(q) ||
        job.jobNumber.toLowerCase().includes(q) ||
        job.shopCategory.toLowerCase().includes(q)
      );
    });
  }, [jobs, activeFilter, searchQuery]);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          {t.navJobs}
        </h1>
        <button
          type="button"
          onClick={onStartVoice}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{t.tapToSpeak}</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.searchJobsPlaceholder}
          aria-label={t.searchJobsPlaceholder}
          className="w-full min-h-[48px] pl-12 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        />
      </div>

      {/* Interactive Filter Controls */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {filters.map((f) => {
          const active = activeFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => onChangeFilter(f.id)}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                active
                  ? "bg-blue-900 text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Jobs Card List */}
      {filteredJobs.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-600">
          {t.noJobsFound}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredJobs.map((job) => (
            <button
              key={job.id}
              type="button"
              onClick={() => onOpenJob(job.id)}
              className="w-full text-left bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-4 sm:p-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">
                    {job.jobNumber} <span aria-hidden="true">·</span> {job.shopCategory}
                  </p>
                  <p className="font-display text-lg font-bold text-slate-900 truncate mt-0.5">
                    {job.customerName}
                  </p>
                  <p className="text-sm text-slate-700 mt-1 line-clamp-2">{job.itemService}</p>
                </div>
                <StatusIndicator status={job.status} t={t} />
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                <div className="text-xs text-slate-600">
                  <span>{t.deliveryDate}: </span>
                  <span className="font-semibold text-slate-900">
                    {formatShortDate(job.deliveryDate)}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="text-right tabular-nums">
                    <span className="text-xs text-slate-500 mr-1.5">
                      {formatINR(job.totalPrice)}
                    </span>
                    <span
                      className={`text-sm font-bold ${
                        job.balanceDue > 0 ? "text-orange-700" : "text-emerald-700"
                      }`}
                    >
                      {job.balanceDue > 0
                        ? `${t.dueLabel} ${formatINR(job.balanceDue)}`
                        : t.paidInFull}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
