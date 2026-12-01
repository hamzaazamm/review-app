import { BILLING_PLAN_HANDLES } from "./app";

export const PLAN_KEYS = {
  STARTER: "starter",
  PRO: "pro",
};

export const PLANS = {
  starter: {
    name: "Spark Starter",
    subtitle: "Everything you need to start",
    handle: BILLING_PLAN_HANDLES.STARTER,
    price: 1.99,
    annualPrice: 19.90,
    annualSavingsLabel: "or $19.90/year and save 17%",
    currencyCode: "USD",
    features: [
      "Up to 200 reviews",
      "Reviews widget",
      "Manual moderation",
      "Basic branding controls",
      "Verified buyer badges",
      "Public replies to reviews",
      "Per-product review control",
      "Email support",
    ],
    limits: {
      reviewsPerMonth: 200,
    },
  },
  pro: {
    name: "Spark Pro",
    subtitle: "For growing stores that want more",
    handle: BILLING_PLAN_HANDLES.PRO,
    price: 7.99,
    annualPrice: 79.90,
    annualSavingsLabel: "or $79.90/year and save 17%",
    currencyCode: "USD",
    features: [
      "Unlimited reviews",
      "Advanced widget styles",
      "Auto-publish & moderation rules",
      "Review request emails",
      "Import and export reviews",
      "Photo and video reviews",
      "Coupon rewards",
      "Analytics dashboard",
      "Priority support",
    ],
    limits: {
      reviewsPerMonth: Infinity,
    },
  },
};

export const PLAN_LABELS = {
  starter: "Spark Starter",
  pro: "Spark Pro",
};

export const PLAN_BADGE_TONES = {
  starter: "info",
  pro: "success",
};

export function isPlanAtLeast(currentPlan, requiredPlan) {
  const order = [PLAN_KEYS.STARTER, PLAN_KEYS.PRO];
  return order.indexOf(currentPlan) >= order.indexOf(requiredPlan);
}

export const PLAN_COMPARISON_ROWS = [
  { category: "Reviews" },
  { label: "Collect & display reviews", starter: true, pro: true },
  { label: "Up to 200 reviews", starter: true, pro: false },
  { label: "Unlimited reviews", starter: false, pro: true },
  { label: "Verified buyer badges", starter: true, pro: true },
  { label: "Public replies to reviews", starter: true, pro: true },
  { label: "Per-product review control", starter: true, pro: true },

  { category: "Widgets" },
  { label: "Basic reviews widget", starter: true, pro: true },
  { label: "Advanced widget styles", starter: false, pro: true },

  { category: "Moderation" },
  { label: "Manual moderation", starter: true, pro: true },
  { label: "Auto-publish rules", starter: false, pro: true },
  { label: "Keyword blocklist", starter: false, pro: true },
  { label: "Duplicate review protection", starter: false, pro: true },

  { category: "Email & Automation" },
  { label: "Review request emails", starter: false, pro: true },
  { label: "Review reminder emails", starter: false, pro: true },
  { label: "Coupon rewards", starter: false, pro: true },

  { category: "Data & Insights" },
  { label: "Photo & video reviews", starter: false, pro: true },
  { label: "Analytics dashboard", starter: false, pro: true },
  { label: "CSV import & export", starter: false, pro: true },

  { category: "Support" },
  { label: "Email support", starter: true, pro: true },
  { label: "Priority support", starter: false, pro: true },
];
