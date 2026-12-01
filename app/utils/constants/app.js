const env = import.meta.env || {};

export const APP_NAME = env.VITE_APP_NAME || "Spark Reviews";
export const APP_HANDLE = env.VITE_APP_HANDLE || "spark-reviews";
export const SUPPORT_EMAIL =
  env.VITE_SUPPORT_EMAIL || "recoverysupport@swiftnine.com";
export const SUPPORT_GMAIL_COMPOSE_URL =
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SUPPORT_EMAIL)}`;

export const APP_STORE_URL = `https://apps.shopify.com/${APP_HANDLE}`;

export const BILLING_PLAN_HANDLES = {
  STARTER: env.VITE_BILLING_HANDLE_STARTER || "spark-starter",
  PRO: env.VITE_BILLING_HANDLE_PRO || "spark-pro",
};
