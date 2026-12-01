import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import { ConfirmModal } from "@/components/modals/ConfirmModal";
import BillingCycleToggle from "@/components/settings/plans/BillingCycleToggle";
import PlanBanners from "@/components/settings/plans/PlanBanners";
import PlanSelectionCard from "@/components/settings/plans/PlanSelectionCard";
import { usePlanSettings } from "@/hooks/usePlanSettings";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { billingService, getManagedPricingUrl } from "@/services/billing.service";
import { authenticate } from "@/shopify.server";
import { BILLING_INTENTS } from "@/utils/constants/billing";
import { APP_PATHS, PUBLIC_PATHS } from "@/utils/constants/paths";
import { PLAN_KEYS, PLANS } from "@/utils/constants/plans";
import { getEffectivePlan } from "@/utils/server/billing-gate";
import { BlockStack, Box, Button, InlineStack, Layout, Page } from "@shopify/polaris";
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

  if (formData.get("intent") === BILLING_INTENTS.CANCEL_SUBSCRIPTION) {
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
  const hasNoSubscription = !planName;

  const {
    billingCycle,
    setBillingCycle,
    managePlanLoading,
    cancelConfirmOpen,
    cancelError,
    showCancelledBanner,
    showProBanner,
    showUpgradeBanner,
    handleManagePlan,
    openCancelConfirm,
    closeCancelConfirm,
    handleCancelConfirm,
    setShowCancelledBanner,
    setShowProBanner,
    setShowUpgradeBanner,
  } = usePlanSettings({ cancelled, justSubscribed, upgrade, managePlanUrl });

  const ctaLabel = hasNoSubscription
    ? "Choose a plan"
    : isPro
      ? "Manage subscription"
      : "Upgrade to Spark Pro";

  return (
    <Page
      title="Plans & Pricing"
      subtitle="Simple, transparent pricing — billed securely through Shopify."
      primaryAction={{
        content: "Manage Pricing",
        icon: CreditCardIcon,
        onAction: handleManagePlan,
        loading: managePlanLoading,
      }}
      actionGroups={[{
        title: "More actions",
        actions: [
          ...(planName ? [{
            content: "Cancel subscription",
            icon: DeleteIcon,
            destructive: true,
            onAction: openCancelConfirm,
          }] : []),
          {
            content: "View subscription",
            icon: ExternalIcon,
            onAction: () => { window.top.location.href = subscriptionsUrl; },
          },
        ],
      }]}
    >
      <BlockStack gap="600">
        <PlanBanners
          isPro={isPro}
          planName={planName}
          hasNoSubscription={hasNoSubscription && !cancelled}
          cancelError={cancelError}
          showCancelled={showCancelledBanner}
          onDismissCancelled={() => setShowCancelledBanner(false)}
          showSubscribed={showProBanner}
          onDismissSubscribed={() => setShowProBanner(false)}
          showPitch={false}
          onDismissPitch={() => { }}
          showUpgrade={showUpgradeBanner}
          onDismissUpgrade={() => setShowUpgradeBanner(false)}
        />

        {/* Toggle + CTA in one row */}
        <InlineStack align="space-between" blockAlign="center" wrap={false}>
          <Box minWidth="180px" />
          <BillingCycleToggle billingCycle={billingCycle} onChange={setBillingCycle} />
          <Box minWidth="180px">
            <InlineStack align="end">
              <Button
                variant={hasNoSubscription ? "primary" : "secondary"}
                icon={CreditCardIcon}
                onClick={handleManagePlan}
                loading={managePlanLoading}
              >
                {ctaLabel}
              </Button>
            </InlineStack>
          </Box>
        </InlineStack>

        <Layout>
          <Layout.Section variant="oneHalf">
            <PlanSelectionCard
              plan={PLANS[PLAN_KEYS.STARTER]}
              isCurrentPlan={isStarter}
              isMostPopular={false}
              billingCycle={billingCycle}
            />
          </Layout.Section>
          <Layout.Section variant="oneHalf">
            <PlanSelectionCard
              plan={PLANS[PLAN_KEYS.PRO]}
              isCurrentPlan={isPro}
              isMostPopular={true}
              billingCycle={billingCycle}
            />
          </Layout.Section>
        </Layout>



        <AppFooterHelp
          links={[
            { label: "View help documentation", url: PUBLIC_PATHS.docs },
          ]}
        />
      </BlockStack>

      <ConfirmModal
        open={cancelConfirmOpen}
        title="Cancel your subscription?"
        message="Your subscription will be cancelled immediately. You will lose access to all app features until you re-subscribe."
        onConfirm={handleCancelConfirm}
        onClose={closeCancelConfirm}
        destructive
      />
    </Page>
  );
}
