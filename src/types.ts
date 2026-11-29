export type LanguageCode = "en" | "hi" | "ta" | "mr" | "bn" | "te";

export type JobStatus = "In Progress" | "Ready" | "Delivered";

export type ShopCategory =
  | "Mobile Repair"
  | "Tailor"
  | "Mechanic"
  | "Cobbler"
  | "Scrap Dealer"
  | "General Repair";

export type TradePreset =
  | "All"
  | "Mobile Repair"
  | "Tailor"
  | "Mechanic"
  | "Cobbler"
  | "Scrap Dealer";

export type ScreenName = "home" | "voice" | "jobs" | "job-detail" | "customers" | "more";

export type JobsFilter = "all" | "in_progress" | "ready" | "pending_payment";

export interface JobCard {
  id: string;
  jobNumber: string;
  customerName: string;
  phoneNumber: string;
  itemService: string;
  shopCategory: ShopCategory;
  totalPrice: number;
  advancePaid: number;
  balanceDue: number;
  deliveryDate: string; // YYYY-MM-DD
  createdDate: string; // YYYY-MM-DD
  status: JobStatus;
  notes?: string;
  voiceTranscript?: string;
  priceEstimated?: boolean;
  quickDraft?: boolean;
}

export interface CustomerRecord {
  key: string;
  name: string;
  phoneNumber: string;
  totalJobs: number;
  activeJobs: number;
  pendingBalance: number;
  totalSpent: number;
  lastJobDate: string;
  jobs: JobCard[];
}
