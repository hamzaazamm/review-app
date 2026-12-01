import { APP_PATHS } from "@/utils/constants/paths";

export const STATUS_MAP = {
  pending: { tone: "warning", label: "Pending" },
  published: { tone: "success", label: "Published" },
  rejected: { tone: "critical", label: "Rejected" },
  spam: { tone: "critical", label: "Spam" },
  archived: { tone: "attention", label: "Archived" },
};

export const REVIEW_TABLE_HEADINGS = [
  { title: "Customer" },
  { title: "Review" },
  { title: "Date" },
  { title: "Status" },
  { title: "Actions", alignment: "end" },
];

export const QUICK_ACTIONS = [
  { label: "Install Widgets", path: APP_PATHS.settingsWidgets },
  { label: "Moderate Reviews", path: APP_PATHS.reviews },
  { label: "Email Settings", path: APP_PATHS.settingsEmails },
  { label: "Products", path: APP_PATHS.settingsProductManagement },
  { label: "Analytics", path: APP_PATHS.analytics },
];

export const DASHBOARD_KPI_CARDS = [
  { key: "total",         label: "Total Reviews",  suffix: null,  toneBase: "base" },
  { key: "published",     label: "Published",      suffix: null,  toneBase: "success" },
  { key: "pending",       label: "Pending",        suffix: null,  toneBase: "caution" },
  { key: "averageRating", label: "Avg Rating",     suffix: "/ 5", toneBase: "base" },
  { key: "responseRate",  label: "Response Rate",  suffix: "%",   toneBase: "base" },
  { key: "verifiedPct",   label: "Verified Buyers",suffix: "%",   toneBase: "base" },
];

export const EMPTY_DASHBOARD_KPI = {
  total: 0, published: 0, pending: 0,
  averageRating: 0, responseRate: 0, verifiedPct: 0,
};
