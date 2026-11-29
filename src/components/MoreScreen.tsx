import { RotateCcw, Store, Globe, Mic, BarChart3 } from "lucide-react";
import { LanguageCode } from "../types";
import { LANGUAGES, SIMULATED_VOICE_SAMPLES, Strings } from "../i18n";

interface MoreScreenProps {
  t: Strings;
  language: LanguageCode;
  shopName: string;
  upiId: string;
  onChangeShopName: (name: string) => void;
  onChangeUpiId: (upi: string) => void;
  onChangeLanguage: (lang: LanguageCode) => void;
  onOpenDailyCash: () => void;
  onResetDemoData: () => void;
  onTryPhrase: () => void;
}

export function MoreScreen({
  t,
  language,
  shopName,
  upiId,
  onChangeShopName,
  onChangeUpiId,
  onChangeLanguage,
  onOpenDailyCash,
  onResetDemoData,
  onTryPhrase,
}: MoreScreenProps) {
  const samples = SIMULATED_VOICE_SAMPLES[language] ?? SIMULATED_VOICE_SAMPLES.en;

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
        {t.moreTitle}
      </h1>

      {/* Shop Profile & UPI Setup */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-2xl bg-blue-900 text-white flex items-center justify-center shrink-0">
              <Store className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Anil Vishwakarma
              </h2>
              <p className="text-sm text-slate-600">{t.shopProfileTitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenDailyCash}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 text-sm font-semibold flex items-center gap-2 cursor-pointer"
          >
            <BarChart3 className="w-4 h-4" aria-hidden="true" />
            <span>{t.dailyCashBtn}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div>
            <label htmlFor="shop-name-input" className="block text-xs font-semibold text-slate-600 mb-1">
              {t.shopNameLabel}
            </label>
            <input
              id="shop-name-input"
              type="text"
              value={shopName}
              onChange={(e) => onChangeShopName(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            />
          </div>
          <div>
            <label htmlFor="shop-upi-input" className="block text-xs font-semibold text-slate-600 mb-1">
              {t.upiIdLabel}
            </label>
            <input
              id="shop-upi-input"
              type="text"
              value={upiId}
              onChange={(e) => onChangeUpiId(e.target.value)}
              placeholder="anilrepair@upi"
              className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            />
          </div>
        </div>
      </section>

      {/* Language Selector */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-blue-800" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-slate-900">{t.languageTitle}</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {LANGUAGES.map((lang) => {
            const active = language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => onChangeLanguage(lang.code)}
                className={`min-h-[52px] px-4 py-2.5 rounded-xl text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                  active
                    ? "bg-blue-900 text-white"
                    : "bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-900"
                }`}
              >
                <p className="font-bold text-sm">{lang.nativeLabel}</p>
                <p className={`text-xs ${active ? "text-blue-200" : "text-slate-500"}`}>
                  {lang.label}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Voice Tips */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Mic className="w-5 h-5 text-orange-600" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900">{t.voiceTipsTitle}</h2>
          </div>
          <button
            type="button"
            onClick={onTryPhrase}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold cursor-pointer"
          >
            {t.tapToSpeak}
          </button>
        </div>

        <ul className="space-y-2 text-sm text-slate-700">
          {samples.map((phrase, idx) => (
            <li key={idx} className="rounded-xl bg-slate-50 px-3.5 py-2.5">
              “{phrase}”
            </li>
          ))}
        </ul>
      </section>

      {/* Reset Demo Data */}
      <section className="pt-2">
        <button
          type="button"
          onClick={onResetDemoData}
          className="min-h-[48px] px-5 py-3 rounded-2xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{t.resetDemoData}</span>
        </button>
      </section>
    </div>
  );
}
