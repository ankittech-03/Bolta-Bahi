import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, ChevronUp, MessageCircle, Phone, Search } from "lucide-react";
import { CustomerRecord, JobCard, LanguageCode } from "../types";
import { Strings } from "../i18n";
import { buildCustomersFromJobs, formatINR, formatShortDate, sanitizePhoneForLink } from "../utils/format";
import { StatusIndicator } from "./StatusIndicator";

interface CustomersScreenProps {
  jobs: JobCard[];
  t: Strings;
  language: LanguageCode;
  onOpenJob: (jobId: string) => void;
}

export function CustomersScreen({ jobs, t, onOpenJob }: CustomersScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  const customers: CustomerRecord[] = useMemo(() => {
    const all = buildCustomersFromJobs(jobs);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.phoneNumber.toLowerCase().includes(q)
    );
  }, [jobs, searchQuery]);

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
        {t.navCustomers}
      </h1>

      <div className="relative">
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.searchCustomersPlaceholder}
          aria-label={t.searchCustomersPlaceholder}
          className="w-full min-h-[48px] pl-12 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        />
      </div>

      {customers.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-600">
          {t.noCustomersFound}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {customers.map((customer) => {
            const isExpanded = expandedKey === customer.key;
            const waPhone = sanitizePhoneForLink(customer.phoneNumber);
            const waLink = waPhone
              ? `https://wa.me/${waPhone}?text=${encodeURIComponent(
                  `Namaste ${customer.name}, update from Anil Repair & Services.`
                )}`
              : undefined;

            return (
              <div
                key={customer.key}
                className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-bold text-slate-900 truncate">
                      {customer.name}
                    </h2>
                    <p className="text-sm text-slate-600 tabular-nums mt-0.5">
                      {customer.phoneNumber || "No phone number"}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-xs font-medium text-slate-500">{t.pendingBalanceLabel}</p>
                    <p
                      className={`font-display text-lg font-bold tabular-nums ${
                        customer.pendingBalance > 0 ? "text-orange-700" : "text-emerald-700"
                      }`}
                    >
                      {formatINR(customer.pendingBalance)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 text-xs text-slate-600 pt-2 border-t border-slate-100">
                  <span>
                    {t.totalJobsLabel}:{" "}
                    <strong className="text-slate-900 tabular-nums">{customer.totalJobs}</strong>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    Total {formatINR(customer.totalSpent)}
                  </span>

                  <button
                    type="button"
                    onClick={() => setExpandedKey(isExpanded ? null : customer.key)}
                    className="min-h-[36px] px-2.5 rounded-lg text-blue-900 hover:bg-blue-50 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>{t.customerHistory}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Contact Actions */}
                <div className="grid grid-cols-2 gap-2.5">
                  {customer.phoneNumber ? (
                    <a
                      href={`tel:${customer.phoneNumber.replace(/\s+/g, "")}`}
                      className="min-h-[44px] px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 font-semibold text-sm flex items-center justify-center gap-2"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>{t.callCustomer}</span>
                    </a>
                  ) : (
                    <span className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-100 text-slate-400 font-semibold text-sm flex items-center justify-center gap-2">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>{t.callCustomer}</span>
                    </span>
                  )}

                  {waLink ? (
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold text-sm flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{t.whatsappCustomer}</span>
                    </a>
                  ) : (
                    <span className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-100 text-slate-400 font-semibold text-sm flex items-center justify-center gap-2">
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{t.whatsappCustomer}</span>
                    </span>
                  )}
                </div>

                {/* Expanded Customer Job History */}
                {isExpanded && (
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    {customer.jobs.map((job) => (
                      <button
                        key={job.id}
                        type="button"
                        onClick={() => onOpenJob(job.id)}
                        className="w-full text-left rounded-xl bg-slate-50 hover:bg-slate-100 p-3 flex items-center justify-between gap-3 cursor-pointer transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {job.itemService}
                          </p>
                          <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                            <span>{formatShortDate(job.deliveryDate)}</span>
                            <span aria-hidden="true">·</span>
                            <StatusIndicator status={job.status} t={t} />
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-sm font-bold tabular-nums text-slate-900">
                            {formatINR(job.totalPrice)}
                          </span>
                          <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
