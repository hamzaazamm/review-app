import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import { ConfirmModal } from "@/components/modals/ConfirmModal";
import PlanBanners from "@/components/settings/plans/PlanBanners";
import PlanComparisonTable from "@/components/settings/plans/PlanComparisonTable";
import { usePersistedBanner } from "@/hooks/usePersistedBanner";
import { usePlanSettings } from "@/hooks/usePlanSettings";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { billingService, getManagedPricingUrl } from "@/services/billing.service";
import { authenticate } from "@/shopify.server";
import { APP_PATHS, PUBLIC_PATHS } from "@/utils/constants/paths";
import { PLAN_KEYS } from "@/utils/constants/plans";
import { getEffectivePlan } from "@/utils/server/billing-gate";
import { Banner, BlockStack, InlineStack, Page, Text } from "@shopify/polaris";
import { CreditCardIcon, DeleteIcon, ExternalIcon } from "@shopify/polaris-icons";
import { redirect, useLoaderData } from "react-router";

export const loader = async ({ request }) => {
  const { billing, session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const url = new URL(request.url);
  const planHandle = url.searchParams.get("plan_handle");
  const upgrade = url.searchParams.get("upgrade") === "1";
  const cancelled = url.searchParams.get("cancelled") === "1";

  let planName, billingId;
  if (process.env.NODE_ENV !== "production" && !planHandle) {
    const shop = await shopSettingsRepository.getByShop(shopDomain);
    planName = getEffectivePlan(shop);
    billingId = shop?.billingId ?? null;
  } else {
    ({ planName, billingId } = await billingService.checkAndSyncPlan(billing, shopDomain, planHandle));
  }

  const storeHandle = shopDomain.replace(".myshopify.com", "");
  return {
    planName,
    billingId,
    upgrade,
    cancelled,
    justSubscribed: Boolean(planHandle) && Boolean(planName),
    managePlanUrl: getManagedPricingUrl(shopDomain),
    subscriptionsUrl: `https://admin.shopify.com/store/${storeHandle}/settings/plan/subscriptions`,
  };
};

export const action = async ({ request }) => {
  const { billing, session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const formData = await request.formData();

  if (formData.get("intent") === "cancel_subscription") {
    try {
      await billingService.cancelSubscription(billing, shopDomain);
      return redirect(`${APP_PATHS.plans}?cancelled=1`);
    } catch (err) {
      return Response.json(
        { error: err.message || "Failed to cancel subscription. Please try again." },
        { status: 500 },
      );
    }
  }

  return Response.json({ error: "Unknown intent" }, { status: 400 });
};

export default function PlansPage() {
  const { planName, upgrade, cancelled, justSubscribed, managePlanUrl, subscriptionsUrl } = useLoaderData();
  const isPro = planName === PLAN_KEYS.PRO;
  const isStarter = planName === PLAN_KEYS.STARTER;
  const [showBanner, setShowBanner] = usePersistedBanner("spark_banner_plans");

  const {
    managePlanLoading,
    cancelConfirmOpen,
    cancelError,
    showCancelledBanner,
    showProBanner,
    showPitchBanner,
    showUpgradeBanner,
    handleManagePlan,
    openCancelConfirm,
    closeCancelConfirm,
    handleCancelConfirm,
    setShowCancelledBanner,
    setShowProBanner,
    setShowPitchBanner,
    setShowUpgradeBanner,
  } = usePlanSettings({ cancelled, justSubscribed, upgrade, managePlanUrl });

  return (
    <Page
      title="Plan & Billing"
      fullWidth
      secondaryActions={[{
        content: showBanner ? "Hide guide" : "Show guide",
        onAction: () => setShowBanner((p) => !p),
      }]}
      actionGroups={[{
        title: "More actions",
        loading: managePlanLoading,
        actions: [
          { content: "Manage plan", icon: CreditCardIcon, onAction: handleManagePlan },
          { content: "View subscriptions", icon: ExternalIcon, onAction: () => { window.top.location.href = subscriptionsUrl; } },
          ...(isPro ? [{
            content: "Cancel subscription",
            icon: DeleteIcon,
            destructive: true,
            onAction: openCancelConfirm,
          }] : []),
        ],
      }]}
    >
      <BlockStack gap="500">
        {showBanner && (
          <Banner title="Plan & Billing" tone="info" onDismiss={() => setShowBanner(false)}>
            <Text as="p" variant="bodySm">
              Spark Starter gives you up to 200 reviews and core widgets. Upgrade to Spark Pro
              to unlock coupon rewards, advanced moderation, email scheduling, request reviews,
              import/export, and all widget types. Billing is managed securely through Shopify.
            </Text>
          </Banner>
        )}
        <PlanBanners
          isPro={isPro}
          cancelError={cancelError}
          showCancelled={showCancelledBanner}
          onDismissCancelled={() => setShowCancelledBanner(false)}
          showSubscribed={showProBanner}
          onDismissSubscribed={() => setShowProBanner(false)}
          showPitch={showPitchBanner}
          onDismissPitch={() => setShowPitchBanner(false)}
          showUpgrade={showUpgradeBanner}
          onDismissUpgrade={() => setShowUpgradeBanner(false)}
        />

        <PlanComparisonTable
          isPro={isPro}
          isStarter={isStarter}
          managePlanLoading={managePlanLoading}
          onManagePlan={handleManagePlan}
        />

        <InlineStack align="center" gap="400">
          <Text variant="bodySm" tone="subdued">No hidden fees</Text>
          <Text variant="bodySm" tone="subdued">·</Text>
          <Text variant="bodySm" tone="subdued">Cancel anytime</Text>
          <Text variant="bodySm" tone="subdued">·</Text>
          <Text variant="bodySm" tone="subdued">Shopify Managed Billing</Text>
        </InlineStack>

        <AppFooterHelp
          links={[{ label: "View help documentation", url: PUBLIC_PATHS.docs }]}
        />
      </BlockStack>

      <ConfirmModal
        open={cancelConfirmOpen}
        title="Cancel your Spark Pro subscription?"
        message="Your subscription will be cancelled immediately. You will lose access to all app features until you re-subscribe."
        onConfirm={handleCancelConfirm}
        onClose={closeCancelConfirm}
        destructive
      />
    </Page>
  );
}
