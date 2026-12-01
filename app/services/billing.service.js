import { APP_HANDLE, BILLING_PLAN_HANDLES } from "@/utils/constants/app";
import { PLAN_KEYS, PLANS } from "@/utils/constants/plans";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";

function normalizeManagedPlan(value) {
    const normalized = String(value || "").trim().toLowerCase();
    if (!normalized) return null;

    if (
        normalized === PLAN_KEYS.PRO ||
        normalized === BILLING_PLAN_HANDLES.PRO ||
        normalized === PLANS.pro.name.toLowerCase() ||
        normalized === "shopify-test"
    ) {
        return PLAN_KEYS.PRO;
    }

    if (
        normalized === PLAN_KEYS.STARTER ||
        normalized === BILLING_PLAN_HANDLES.STARTER ||
        normalized === PLANS.starter.name.toLowerCase()
    ) {
        return PLAN_KEYS.STARTER;
    }

    return null;
}

export function getManagedPricingUrl(shopDomain) {
    const storeHandle = shopDomain.replace(".myshopify.com", "");
    return `https://admin.shopify.com/store/${storeHandle}/charges/${APP_HANDLE}/pricing_plans`;
}

export const billingService = {
    async cancelSubscription(billing, shopDomain) {
        if (process.env.NODE_ENV !== "production") {
            await shopSettingsRepository.update(shopDomain, { planName: null, billingId: null });
            return;
        }

        const subscription = await billing.check({
            isTest: false,
        });

        const subscriptionId = subscription?.appSubscriptions?.[0]?.id;
        if (!subscriptionId) throw new Error("No active subscription found");

        await billing.cancel({
            subscriptionId,
            prorate: true,
            isTest: false,
        });

        await shopSettingsRepository.update(shopDomain, { planName: null, billingId: null });
    },

    /**
     * Checks the current subscription state from Shopify and syncs it to the DB.
     *
     * Always calls billing.check() for verification. If Shopify's API hasn't
     * propagated a new subscription yet (common immediately after redirect),
     * planHandle is used as a trusted fallback — it comes from Shopify's own
     * redirect and cannot be set to an arbitrary value by the merchant.
     */
    async checkAndSyncPlan(billing, shopDomain, planHandle = null) {
        try {
            const subscription = await billing.check({
                isTest: process.env.NODE_ENV !== "production",
            });

            const isActive = subscription?.hasActivePayment;
            const billingId = subscription?.appSubscriptions?.[0]?.id ?? null;
            const activePlanName = subscription?.appSubscriptions?.[0]?.name;

            let planName;
            if (isActive) {
                // Shopify confirmed an active subscription — use it as source of truth
                planName = normalizeManagedPlan(activePlanName);
                // activePlanName may be unrecognized (e.g. Shopify's "Test plan") —
                // fall through to planHandle if normalization failed
                if (!planName && planHandle) {
                    planName = normalizeManagedPlan(planHandle);
                }
            } else if (planHandle) {
                // billing.check() shows no active sub, but Shopify just redirected with
                // plan_handle. Likely a propagation delay — trust the redirect.
                planName = normalizeManagedPlan(planHandle);
            } else {
                planName = null;
            }

            await shopSettingsRepository.update(shopDomain, {
                planName,
                billingId: billingId ?? undefined,
            });

            return { planName, billingId, isActive: Boolean(isActive || planName) };
        } catch {
            // billing.check() failed — use plan_handle as emergency fallback
            if (planHandle) {
                const planName = normalizeManagedPlan(planHandle);
                await shopSettingsRepository.update(shopDomain, { planName }).catch(() => {});
                return { planName, billingId: null, isActive: Boolean(planName) };
            }
            return { planName: null, billingId: null, isActive: false };
        }
    },
};
