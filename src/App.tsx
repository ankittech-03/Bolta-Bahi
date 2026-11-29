import { useEffect, useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  JobCard,
  JobsFilter,
  LanguageCode,
  ScreenName,
  ShopCategory,
  TradePreset,
} from "./types";
import { TRANSLATIONS } from "./i18n";
import { createInitialDemoJobs } from "./data/demoData";
import {
  buildCustomersFromJobs,
  buildTimeoutQuickDraft,
  getLocalIsoDate,
} from "./utils/format";
import { TopBar, BottomNav, DesktopSidebar } from "./components/Navigation";
import { HomeDashboard } from "./components/HomeDashboard";
import { VoiceEntryScreen } from "./components/VoiceEntryScreen";
import { JobCardScreen } from "./components/JobCardScreen";
import { JobsScreen } from "./components/JobsScreen";
import { CustomersScreen } from "./components/CustomersScreen";
import { MoreScreen } from "./components/MoreScreen";
import { DailyCashModal } from "./components/DailyCashModal";

const STORAGE_JOBS_KEY = "bolta_bahi_jobs_v1";
const STORAGE_LANG_KEY = "bolta_bahi_lang_v1";
const STORAGE_SHOP_KEY = "bolta_bahi_shop_v1";
const STORAGE_UPI_KEY = "bolta_bahi_upi_v1";

function loadInitialJobs(): JobCard[] {
  try {
    const raw = localStorage.getItem(STORAGE_JOBS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as JobCard[];
      }
    }
  } catch {
    // ignore storage errors
  }
  return createInitialDemoJobs();
}

function loadInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved && saved in TRANSLATIONS) {
      return saved as LanguageCode;
    }
  } catch {
    // ignore storage errors
  }
  return "en";
}

function loadStorageString(key: string, fallback: string): string {
  try {
    const val = localStorage.getItem(key);
    return val && val.trim() ? val : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [jobs, setJobs] = useState<JobCard[]>(loadInitialJobs);
  const [language, setLanguage] = useState<LanguageCode>(loadInitialLanguage);
  const [activeTrade, setActiveTrade] = useState<TradePreset>("All");
  const [shopName, setShopName] = useState(() =>
    loadStorageString(STORAGE_SHOP_KEY, "Anil Repair & Services")
  );
  const [upiId, setUpiId] = useState(() =>
    loadStorageString(STORAGE_UPI_KEY, "anilrepair@upi")
  );

  const [screen, setScreen] = useState<ScreenName>("home");
  const [previousScreen, setPreviousScreen] = useState<ScreenName>("home");
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [jobsFilter, setJobsFilter] = useState<JobsFilter>("all");
  const [showDailyCash, setShowDailyCash] = useState(false);

  const [isParsingVoice, setIsParsingVoice] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [prefilledTranscript, setPrefilledTranscript] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_JOBS_KEY, JSON.stringify(jobs));
    } catch {
      // ignore storage errors
    }
  }, [jobs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SHOP_KEY, shopName);
      localStorage.setItem(STORAGE_UPI_KEY, upiId);
    } catch {
      // ignore storage errors
    }
  }, [shopName, upiId]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const customersList = useMemo(
    () =>
      buildCustomersFromJobs(jobs).map((c) => ({
        name: c.name,
        phone: c.phoneNumber,
      })),
    [jobs]
  );

  const navigateTo = (next: ScreenName) => {
    setVoiceError(null);
    if (next !== "voice") {
      setPrefilledTranscript("");
    }
    setPreviousScreen(screen);
    setScreen(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStartVoice = (prefillPhrase?: string) => {
    setPrefilledTranscript(prefillPhrase ?? "");
    navigateTo("voice");
  };

  const handleOpenJob = (jobId: string) => {
    setPreviousScreen(screen === "voice" ? "jobs" : screen);
    setSelectedJobId(jobId);
    setScreen("job-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenJobsWithFilter = (filter: JobsFilter) => {
    setJobsFilter(filter);
    navigateTo("jobs");
  };

  const handleUpdateJob = (updated: JobCard) => {
    setJobs((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
  };

  const handleCreateJobFromTranscript = async (transcript: string) => {
    setIsParsingVoice(true);
    setVoiceError(null);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch("/api/parse-job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          transcript,
          language,
          activeTrade,
          todayIso: getLocalIsoDate(0),
          existingCustomers: customersList,
        }),
      });
      window.clearTimeout(timeoutId);

      const payload = (await response.json()) as {
        error?: string;
        timedOut?: boolean;
        customerName?: string;
        phoneNumber?: string;
        itemService?: string;
        shopCategory?: ShopCategory;
        totalPrice?: number;
        advancePaid?: number;
        balanceDue?: number;
        deliveryDate?: string;
        status?: "In Progress" | "Ready" | "Delivered";
        priceEstimated?: boolean;
        notes?: string;
      };

      if (response.status === 408 || payload.timedOut) {
        const draft = buildTimeoutQuickDraft(transcript, activeTrade, customersList);
        const nextNum = 1042 + jobs.length;
        const quickJob: JobCard = {
          id: `job-${Date.now()}`,
          jobNumber: `BB-${nextNum}`,
          ...draft,
          createdDate: getLocalIsoDate(0),
          voiceTranscript: transcript,
          quickDraft: true,
        };
        setJobs((prev) => [quickJob, ...prev]);
        setSelectedJobId(quickJob.id);
        setPreviousScreen("home");
        setScreen("job-detail");
        showToast(`Quick draft ${quickJob.jobNumber} ready`);
        return;
      }

      if (!response.ok) {
        throw new Error(payload.error || "Could not create job card. Please try again.");
      }

      const nextNum = 1042 + jobs.length;
      const newJob: JobCard = {
        id: `job-${Date.now()}`,
        jobNumber: `BB-${nextNum}`,
        customerName: payload.customerName || "Walk-in Customer",
        phoneNumber: payload.phoneNumber || "",
        itemService: payload.itemService || transcript,
        shopCategory: payload.shopCategory || "General Repair",
        totalPrice: payload.totalPrice ?? 0,
        advancePaid: payload.advancePaid ?? 0,
        balanceDue: payload.balanceDue ?? 0,
        deliveryDate: payload.deliveryDate || getLocalIsoDate(2),
        createdDate: getLocalIsoDate(0),
        status: payload.status || "In Progress",
        notes: payload.notes || "",
        voiceTranscript: transcript,
        priceEstimated: Boolean(payload.priceEstimated),
      };

      setJobs((prev) => [newJob, ...prev]);
      setSelectedJobId(newJob.id);
      setPreviousScreen("home");
      setScreen("job-detail");
      showToast(`Job card ${newJob.jobNumber} created`);
    } catch (err) {
      window.clearTimeout(timeoutId);
      if (err instanceof DOMException && err.name === "AbortError") {
        const draft = buildTimeoutQuickDraft(transcript, activeTrade, customersList);
        const nextNum = 1042 + jobs.length;
        const quickJob: JobCard = {
          id: `job-${Date.now()}`,
          jobNumber: `BB-${nextNum}`,
          ...draft,
          createdDate: getLocalIsoDate(0),
          voiceTranscript: transcript,
          quickDraft: true,
        };
        setJobs((prev) => [quickJob, ...prev]);
        setSelectedJobId(quickJob.id);
        setPreviousScreen("home");
        setScreen("job-detail");
        showToast(`Quick draft ${quickJob.jobNumber} ready`);
      } else {
        setVoiceError(
          err instanceof Error ? err.message : "Failed to parse voice message."
        );
      }
    } finally {
      setIsParsingVoice(false);
    }
  };

  const handleResetDemoData = () => {
    const fresh = createInitialDemoJobs();
    setJobs(fresh);
    setActiveTrade("All");
    showToast("Demo data restored");
    navigateTo("home");
  };

  const selectedJob = jobs.find((j) => j.id === selectedJobId) ?? jobs[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <TopBar
        t={t}
        language={language}
        onChangeLanguage={setLanguage}
        onNavigateHome={() => navigateTo("home")}
      />

      <div className="flex-1 flex w-full max-w-7xl mx-auto">
        <DesktopSidebar activeScreen={screen} onNavigate={navigateTo} t={t} />

        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-5 sm:py-7 pb-24 lg:pb-10">
          {screen === "home" && (
            <HomeDashboard
              jobs={jobs}
              t={t}
              language={language}
              activeTrade={activeTrade}
              shopName={shopName}
              onChangeTrade={setActiveTrade}
              onStartVoice={handleStartVoice}
              onOpenJob={handleOpenJob}
              onOpenJobsWithFilter={handleOpenJobsWithFilter}
              onOpenDailyCash={() => setShowDailyCash(true)}
              onNavigate={navigateTo}
            />
          )}

          {screen === "voice" && (
            <VoiceEntryScreen
              t={t}
              language={language}
              initialTranscript={prefilledTranscript}
              isSubmitting={isParsingVoice}
              errorMessage={voiceError}
              onBack={() => navigateTo("home")}
              onCreateJobFromTranscript={handleCreateJobFromTranscript}
            />
          )}

          {screen === "job-detail" && selectedJob && (
            <JobCardScreen
              job={selectedJob}
              t={t}
              language={language}
              shopName={shopName}
              upiId={upiId}
              onBack={() => navigateTo(previousScreen === "voice" ? "jobs" : previousScreen)}
              onUpdateJob={handleUpdateJob}
              onNotify={showToast}
            />
          )}

          {screen === "jobs" && (
            <JobsScreen
              jobs={jobs}
              t={t}
              activeFilter={jobsFilter}
              onChangeFilter={setJobsFilter}
              onOpenJob={handleOpenJob}
              onStartVoice={() => handleStartVoice()}
            />
          )}

          {screen === "customers" && (
            <CustomersScreen
              jobs={jobs}
              t={t}
              language={language}
              onOpenJob={handleOpenJob}
            />
          )}

          {screen === "more" && (
            <MoreScreen
              t={t}
              language={language}
              shopName={shopName}
              upiId={upiId}
              onChangeShopName={setShopName}
              onChangeUpiId={setUpiId}
              onChangeLanguage={setLanguage}
              onOpenDailyCash={() => setShowDailyCash(true)}
              onResetDemoData={handleResetDemoData}
              onTryPhrase={() => handleStartVoice()}
            />
          )}
        </main>
      </div>

      {showDailyCash && (
        <DailyCashModal
          jobs={jobs}
          shopName={shopName}
          t={t}
          onClose={() => setShowDailyCash(false)}
          onNotify={showToast}
        />
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 right-4 left-4 sm:left-auto sm:right-6 z-50 bg-blue-950 text-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-2.5 max-w-sm ml-auto"
        >
          <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0" aria-hidden="true" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      <BottomNav activeScreen={screen} onNavigate={navigateTo} t={t} />
    </div>
  );
}
