import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { CheckCircle2, MessageCircle, Printer, QrCode, X } from "lucide-react";
import { JobCard, LanguageCode } from "../types";
import { Strings, buildWhatsAppMessage } from "../i18n";
import { buildUpiUri, formatINR, formatShortDate, sanitizePhoneForLink } from "../utils/format";

interface ReceiptQrModalProps {
  job: JobCard;
  shopName: string;
  upiId: string;
  language: LanguageCode;
  t: Strings;
  onClose: () => void;
}

export function ReceiptQrModal({
  job,
  shopName,
  upiId,
  language,
  t,
  onClose,
}: ReceiptQrModalProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const upiUri = buildUpiUri(job, shopName, upiId);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(upiUri, {
      width: 220,
      margin: 1,
      color: {
        dark: "#0f172a",
        light: "#ffffff",
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl("");
      });
    return () => {
      active = false;
    };
  }, [upiUri]);

  const whatsappText = buildWhatsAppMessage(job, language, shopName);
  const waPhone = sanitizePhoneForLink(job.phoneNumber);
  const whatsappUrl = waPhone
    ? `https://wa.me/${waPhone}?text=${encodeURIComponent(whatsappText)}`
    : `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="print-receipt w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 space-y-5 shadow-xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-blue-800">{shopName}</p>
            <h2 className="font-display text-xl font-bold text-slate-900 mt-0.5">
              {t.receiptTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {job.jobNumber} <span aria-hidden="true">·</span> {formatShortDate(job.createdDate)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="no-print min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer shrink-0"
            aria-label={t.cancelLabel}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Receipt Summary */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-slate-500">{t.customerDetails}</p>
              <p className="font-display text-base font-bold text-slate-900">{job.customerName}</p>
              {job.phoneNumber && (
                <p className="text-xs text-slate-600 tabular-nums">{job.phoneNumber}</p>
              )}
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500">{t.deliveryDate}</p>
              <p className="text-sm font-bold text-slate-900">
                {formatShortDate(job.deliveryDate)}
              </p>
            </div>
          </div>

          <div className="pt-2.5 border-t border-slate-200/80">
            <p className="text-xs text-slate-500">{t.serviceDetails}</p>
            <p className="text-sm font-semibold text-slate-900 mt-0.5">{job.itemService}</p>
          </div>

          <div className="pt-2.5 border-t border-slate-200/80 grid grid-cols-3 gap-2 tabular-nums">
            <div>
              <p className="text-xs text-slate-500">{t.totalCost}</p>
              <p className="text-sm font-bold text-slate-900">{formatINR(job.totalPrice)}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{t.advancePaid}</p>
              <p className="text-sm font-bold text-emerald-700">{formatINR(job.advancePaid)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500">{t.balanceDue}</p>
              <p
                className={`text-base font-bold ${
                  job.balanceDue > 0 ? "text-orange-700" : "text-emerald-700"
                }`}
              >
                {formatINR(job.balanceDue)}
              </p>
            </div>
          </div>
        </div>

        {/* Scannable UPI QR Code */}
        <div className="rounded-2xl border border-slate-200 p-4 flex flex-col items-center text-center space-y-2.5">
          {job.balanceDue > 0 ? (
            <>
              <div className="w-44 h-44 rounded-2xl bg-white border border-slate-200 flex items-center justify-center p-2">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={`UPI QR code for ${formatINR(job.balanceDue)}`}
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <QrCode className="w-16 h-16 text-slate-400" aria-hidden="true" />
                )}
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-bold text-slate-900 tabular-nums">
                  {formatINR(job.balanceDue)} <span aria-hidden="true">·</span> {upiId}
                </p>
                <p className="text-xs text-slate-600">{t.scanToPayUpi}</p>
              </div>
            </>
          ) : (
            <div className="py-4 flex flex-col items-center gap-2 text-emerald-700">
              <CheckCircle2 className="w-10 h-10" aria-hidden="true" />
              <p className="font-display text-lg font-bold">{t.paidInFull}</p>
            </div>
          )}
        </div>

        {/* Print & Share Actions */}
        <div className="no-print grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>{t.printReceipt}</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{t.sendWhatsApp}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
