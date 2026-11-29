import { Home, ClipboardList, Users, Menu, Globe, Mic } from "lucide-react";
import { LanguageCode, ScreenName } from "../types";
import { LANGUAGES, Strings } from "../i18n";

interface TopBarProps {
  t: Strings;
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  onNavigateHome: () => void;
}

export function TopBar({ t, language, onChangeLanguage, onNavigateHome }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-12 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between gap-4">
      <button
        type="button"
        onClick={onNavigateHome}
        className="flex items-center gap-2.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-lg pr-2 whitespace-nowrap shrink-0"
      >
        <span className="w-8 h-8 rounded-lg bg-blue-900 text-white flex items-center justify-center shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="4" y="3" width="16" height="18" rx="3" stroke="currentColor" strokeWidth="2" />
            <path d="M8 8h8M8 12h5" stroke="#FB923C" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="15.5" cy="15.5" r="2.5" fill="#FB923C" />
          </svg>
        </span>
        <span className="font-display text-lg font-bold tracking-tight text-blue-950 whitespace-nowrap shrink-0">
          {t.brandName}
        </span>
      </button>

      <div className="flex items-center gap-2 shrink-0">
        <label htmlFor="language-select" className="sr-only">
          {t.languageTitle}
        </label>
        <div className="relative flex items-center">
          <Globe className="w-4 h-4 text-blue-800 absolute left-2.5 pointer-events-none" aria-hidden="true" />
          <select
            id="language-select"
            value={language}
            onChange={(e) => onChangeLanguage(e.target.value as LanguageCode)}
            className="min-h-[36px] pl-8 pr-7 py-1 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 cursor-pointer"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.nativeLabel} ({lang.label})
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}

interface NavProps {
  activeScreen: ScreenName;
  onNavigate: (screen: ScreenName) => void;
  t: Strings;
}

export function BottomNav({ activeScreen, onNavigate, t }: NavProps) {
  const currentTab: ScreenName = activeScreen === "job-detail" ? "jobs" : activeScreen;

  const items: { id: ScreenName; label: string; icon: typeof Home }[] = [
    { id: "home", label: t.navHome, icon: Home },
    { id: "jobs", label: t.navJobs, icon: ClipboardList },
    { id: "customers", label: t.navCustomers, icon: Users },
    { id: "more", label: t.navMore, icon: Menu },
  ];

  return (
    <nav
      aria-label="Primary"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
    >
      <div className="grid grid-cols-4 h-14 items-center max-w-xl mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-700 ${
                isActive ? "text-blue-900" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.8} aria-hidden="true" />
              <span className={`text-[11px] leading-none whitespace-nowrap ${isActive ? "font-bold text-blue-900" : "font-medium"}`}>
                {item.label}
              </span>
              {isActive && <span className="w-5 h-0.5 bg-orange-600 rounded-full mt-0.5" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function DesktopSidebar({ activeScreen, onNavigate, t }: NavProps) {
  const currentTab: ScreenName = activeScreen === "job-detail" ? "jobs" : activeScreen;

  const items: { id: ScreenName; label: string; icon: typeof Home }[] = [
    { id: "home", label: t.navHome, icon: Home },
    { id: "jobs", label: t.navJobs, icon: ClipboardList },
    { id: "customers", label: t.navCustomers, icon: Users },
    { id: "more", label: t.navMore, icon: Menu },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-60 shrink-0 border-r border-slate-200 bg-white min-h-[calc(100vh-3rem)] p-4 gap-6">
      <button
        type="button"
        onClick={() => onNavigate("voice")}
        className="w-full min-h-[48px] px-4 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 active:scale-[0.98] text-white font-semibold text-sm flex items-center justify-center gap-2.5 shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 whitespace-nowrap"
      >
        <Mic className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span>{t.tapToSpeak}</span>
      </button>

      <nav aria-label="Desktop navigation" className="flex flex-col gap-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 whitespace-nowrap ${
                isActive
                  ? "bg-blue-50 text-blue-900"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? "text-blue-900" : "text-slate-500"}`} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-100 px-2">
        <p className="text-xs font-semibold text-slate-800">Anil Repair &amp; Services</p>
        <p className="text-xs text-slate-500 mt-0.5">Main Market · Ledger</p>
      </div>
    </aside>
  );
}
