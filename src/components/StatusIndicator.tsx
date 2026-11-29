import { CheckCircle2, Clock, PackageCheck } from "lucide-react";
import { JobStatus } from "../types";
import { Strings, getStatusLabel } from "../i18n";

interface StatusIndicatorProps {
  status: JobStatus;
  t: Strings;
  size?: "sm" | "md";
}

export function StatusIndicator({ status, t, size = "sm" }: StatusIndicatorProps) {
  const label = getStatusLabel(status, t);
  const textSize = size === "md" ? "text-sm font-semibold" : "text-xs font-semibold";
  const iconSize = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";

  if (status === "Ready") {
    return (
      <span className={`inline-flex items-center gap-1.5 text-emerald-700 ${textSize} whitespace-nowrap shrink-0`}>
        <CheckCircle2 className={iconSize} aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (status === "Delivered") {
    return (
      <span className={`inline-flex items-center gap-1.5 text-slate-500 ${textSize} whitespace-nowrap shrink-0`}>
        <PackageCheck className={iconSize} aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1.5 text-orange-700 ${textSize} whitespace-nowrap shrink-0`}>
      <Clock className={iconSize} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
