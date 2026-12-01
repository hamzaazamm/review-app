import { FormSaveBar } from "@/components/common/FormSaveBar";
import GeneralSettingsForm from "@/components/settings/general/GeneralSettingsForm";
import StoreOverviewCard from "@/components/settings/general/StoreOverviewCard";
import { useAdvancedSettings } from "@/hooks/useAdvancedSettings";
import { brandingRepository } from "@/repositories/branding.repository";
import { reviewRequestRepository } from "@/repositories/review-request.repository";
import { reviewRepository } from "@/repositories/review.repository";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { authenticate } from "@/shopify.server";
import { PLAN_KEYS } from "@/utils/constants/plans";
import { generateCsv } from "@/utils/helpers/csv";
import { Box, Layout, Page } from "@shopify/polaris";
import { useLoaderData } from "react-router";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const [shop, reviewCounts, requestCount] = await Promise.all([
    shopSettingsRepository.getByShop(shopDomain),
    reviewRepository.countByStatus(shopDomain),
    reviewRequestRepository.countByShop(shopDomain),
  ]);
  return {
    settings: shop,
    reviewCounts,
    requestCount,
    planName: shop?.planName ?? PLAN_KEYS.STARTER,
    smtpConfigured: Boolean(shop?.smtpHost && shop?.smtpUser && shop?.smtpPass && shop?.smtpVerifiedAt),
  };
};

export const action = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "save") {
    const reviewsEnabled = formData.get("reviewsEnabled") === "true";
    const allowDuplicateReviews = formData.get("allowDuplicateReviews") === "true";
    await shopSettingsRepository.update(shopDomain, { reviewsEnabled, allowDuplicateReviews });
    return Response.json({ success: true });
  }
  if (intent === "delete_all_reviews") {
    await reviewRepository.deleteAllByShop(shopDomain);
    return Response.json({ success: true, deleted: "reviews" });
  }
  if (intent === "delete_all_requests") {
    await reviewRequestRepository.deleteAllByShop(shopDomain);
    return Response.json({ success: true, deleted: "requests" });
  }
  if (intent === "reset_branding") {
    await brandingRepository.reset(shopDomain);
    return Response.json({ success: true, deleted: "branding" });
  }
  if (intent === "export_all_reviews") {
    const reviews = await reviewRepository.list(shopDomain, { take: 50000 });
    const csv = generateCsv(reviews);
    return Response.json({ intent: "export_all_reviews", csv });
  }

  return Response.json({ error: "Unknown intent" }, { status: 400 });
};

export default function GeneralSettingsPage() {
  const { settings, reviewCounts, requestCount, planName, smtpConfigured } = useLoaderData();
  const adv = useAdvancedSettings(settings, reviewCounts, requestCount);

  return (
    <Page title="Advanced" fullWidth>
      <FormSaveBar
        id="advanced-save-bar"
        open={adv.isDirty}
        saving={adv.saving}
        onSave={adv.handleSave}
        onDiscard={adv.handleDiscard}
      />
      <Box paddingBlockEnd="800">
        <Layout>
          <Layout.Section>
            <GeneralSettingsForm
              form={adv.form}
              onChange={adv.handleChange}
              saving={adv.saving}
              reviewCount={adv.liveReviewCount}
              requestCount={adv.liveRequestCount}
              deleteReviewsSuccess={adv.deleteReviewsSuccess}
              deleteRequestsSuccess={adv.deleteRequestsSuccess}
              resetBrandingSuccess={adv.resetBrandingSuccess}
              onDeleteAllReviews={adv.handleDeleteAllReviews}
              deletingReviews={adv.deletingReviews}
              onDeleteAllRequests={adv.handleDeleteAllRequests}
              deletingRequests={adv.deletingRequests}
              onResetBranding={adv.handleResetBranding}
              resettingBranding={adv.resettingBranding}
              onExport={adv.handleExport}
              exporting={adv.exporting}
            />
          </Layout.Section>
          <Layout.Section variant="oneThird">
            <StoreOverviewCard
              reviewCounts={{ ...reviewCounts, all: adv.liveReviewCount }}
              requestCount={adv.liveRequestCount}
              planName={planName}
              smtpConfigured={smtpConfigured}
              reviewsEnabled={adv.form.reviewsEnabled}
            />
          </Layout.Section>
        </Layout>
      </Box>
    </Page>
  );
}
