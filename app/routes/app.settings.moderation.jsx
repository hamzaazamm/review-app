import { FormSaveBar } from "@/components/common";
import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import ContentFiltersCard from "@/components/settings/moderation/ContentFiltersCard";
import ModerationRulesSummary from "@/components/settings/moderation/ModerationRulesSummary";
import PublishingRulesCard from "@/components/settings/moderation/PublishingRulesCard";
import SubmissionRulesCard from "@/components/settings/moderation/SubmissionRulesCard";
import { useModerationSettings } from "@/hooks/useModerationSettings";
import { usePersistedBanner } from "@/hooks/usePersistedBanner";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { authenticate } from "@/shopify.server";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import {
  normalizeBlockedKeywords,
  parseMinRating,
  parseMinReviewLength,
  parseModerationMode,
} from "@/utils/helpers/moderation";
import { PLAN_KEYS } from "@/utils/constants/plans";
import { requirePlan } from "@/utils/server/billing-gate";
import { Banner, BlockStack, Layout, Link, Page } from "@shopify/polaris";
import { useLoaderData } from "react-router";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shop = await shopSettingsRepository.getByShop(session.shop);
  requirePlan(shop, PLAN_KEYS.PRO);
  return {
    settings: {
      reviewsEnabled: shop?.reviewsEnabled ?? true,
      moderationMode: shop?.moderationMode ?? "auto_publish",
      minRatingToPublish: shop?.minRatingToPublish ?? 1,
      blockedKeywords: shop?.blockedKeywords ?? "",
      verifiedBuyersOnly: shop?.verifiedBuyersOnly ?? false,
      allowDuplicateReviews: shop?.allowDuplicateReviews ?? true,
      minReviewLength: shop?.minReviewLength ?? 0,
    },
  };
};

export const action = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "save") {
    await shopSettingsRepository.update(session.shop, {
      reviewsEnabled: formData.get("reviewsEnabled") === "true",
      moderationMode: parseModerationMode(formData.get("moderationMode")),
      minRatingToPublish: parseMinRating(formData.get("minRatingToPublish")),
      blockedKeywords: normalizeBlockedKeywords(formData.get("blockedKeywords")),
      verifiedBuyersOnly: formData.get("verifiedBuyersOnly") === "true",
      allowDuplicateReviews: formData.get("allowDuplicateReviews") === "true",
      minReviewLength: parseMinReviewLength(formData.get("minReviewLength")),
    });
    return Response.json({ success: true });
  }

  return Response.json({ error: "Unknown intent" }, { status: 400 });
};

export default function ModerationSettingsPage() {
  const { settings } = useLoaderData();
  const [showBanner, setShowBanner] = usePersistedBanner("spark_banner_moderation");
  const { form, handleChange, handleSave, handleDiscard, isSaving, isDirty } = useModerationSettings(settings);

  return (
    <Page
      title="Publishing & Moderation"
      fullWidth
      secondaryActions={[{
        content: showBanner ? "Hide guide" : "Show guide",
        onAction: () => setShowBanner((p) => !p),
      }]}
    >
      <FormSaveBar
        id="moderation-save-bar"
        open={isDirty}
        saving={isSaving}
        onSave={handleSave}
        onDiscard={handleDiscard}
      />
      <Layout>
        <Layout.Section>
          <BlockStack gap="400">
            {showBanner && (
              <Banner title="How moderation works" onDismiss={() => setShowBanner(false)}>
                <BlockStack gap="200">
                  <p>
                    Control how reviews are published on your storefront. Choose auto-publish or manual
                    review, filter out spam keywords, enforce a minimum length, and restrict who can submit.
                  </p>
                  <Link url={PUBLIC_PATHS.helpModeration} target="_blank">
                    Learn more in the moderation guide →
                  </Link>
                </BlockStack>
              </Banner>
            )}
            <PublishingRulesCard form={form} onChange={handleChange} />
            <ContentFiltersCard form={form} onChange={handleChange} />
            <SubmissionRulesCard form={form} onChange={handleChange} />
          </BlockStack>
          <AppFooterHelp
            links={[{ label: "View Moderation Guide", url: PUBLIC_PATHS.helpModeration }]}
          />
        </Layout.Section>

        <Layout.Section variant="oneThird">
          <ModerationRulesSummary form={form} />
        </Layout.Section>
      </Layout>
    </Page>
  );
}
