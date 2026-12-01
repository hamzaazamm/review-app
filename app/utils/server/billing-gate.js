import { APP_PATHS } from "@/utils/constants/paths";
import { isPlanAtLeast, PLANS } from "@/utils/constants/plans";
import { redirect } from "react-router";

function normalizePlanName(value) {
  if (!value) return null;
  if (PLANS[value]) return value;
  const match = Object.entries(PLANS).find(([, p]) => p.handle === value);
  return match ? match[0] : null;
}

export function getEffectivePlan(shop) {
  const devOverride = !import.meta.env.PROD ? import.meta.env.VITE_DEV_PLAN_OVERRIDE : null;
  if (devOverride) return normalizePlanName(devOverride) ?? devOverride;
  return shop?.planName || null;
}

export function requirePlan(shop, requiredPlan) {
  const currentPlan = getEffectivePlan(shop);
  if (!isPlanAtLeast(currentPlan, requiredPlan)) {
    throw redirect(`${APP_PATHS.plans}?upgrade=1`);
  }
}
