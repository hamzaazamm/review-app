import { EmbedMissingBanner } from "@/components/banners";
import { FormSaveBar } from "@/components/common";
import { AllReviewsCounterSettings } from "@/components/widget-editor/settings/all-reviews-counter/AllReviewsCounter";
import { FloatingTabSettings } from "@/components/widget-editor/settings/floating-reviews-tab/FloatingTabSettings";
import { ReviewsWidgetSettings } from "@/components/widget-editor/settings/reviews-widget/ReviewsWidget";
import { StarRatingBadgeSettings } from "@/components/widget-editor/settings/star-rating-badge/StarRatingBadge";
import { WriteAReviewSettings } from "@/components/widget-editor/settings/write-a-review/WriteAReview";
import { WidgetEditorHeader } from "@/components/widget-editor/WidgetEditorHeader";
import { WidgetPreview } from "@/components/widget-editor/WidgetPreview";
import { useWidgetEditor } from "@/hooks/useWidgetEditor";
import { WIDGET_STYLE_FIELDS } from "@/utils/constants/branding";
import { brandingService } from "@/services/branding.service";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { themeService } from "@/services/theme.service";
import { authenticate } from "@/shopify.server";
import { PLAN_KEYS } from "@/utils/constants/plans";
import { requirePlan } from "@/utils/server/billing-gate";
import { APP_BLOCK_APP_HANDLES, WIDGETS } from "@/utils/constants/widgets";
import { buildBlockInstallUrl, EMBED_HANDLE, parseWidgetSavePayload } from "@/utils/helpers/widgets";
import { syncWidgetMetafields } from "@/utils/server/widget-metafield-sync";
import { Banner, BlockStack, Layout, Page, Text } from "@shopify/polaris";
import { data, useLoaderData } from "react-router";

const WIDGET_SETTINGS_MAP = {
  "reviews-widget": ReviewsWidgetSettings,
  "star-rating": StarRatingBadgeSettings,
  "write-a-review": WriteAReviewSettings,
  "review-counter": AllReviewsCounterSettings,
  "floating-review-tab": FloatingTabSettings,
};

export const loader = async ({ request, params }) => {
  const { admin, session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const { handle } = params;

  const widget = WIDGETS.find((w) => w.handle === handle);
  if (!widget) throw new Response("Not Found", { status: 404 });

  if (handle !== "reviews-widget") {
    const shop = await shopSettingsRepository.getByShop(shopDomain);
    requirePlan(shop, PLAN_KEYS.PRO);
  }

  const apiKey = process.env.SHOPIFY_API_KEY;
  const isEmbed = widget.type === "embed";

  try {
    const [branding, widgetSettings, themeCheck] = await Promise.all([
      brandingService.getBranding(shopDomain),
      brandingService.getWidgetSettings(shopDomain, handle),
      isEmbed
        ? themeService.getAppEmbedStatus(admin, apiKey, EMBED_HANDLE)
        : themeService.getInstalledAppBlocks(admin, APP_BLOCK_APP_HANDLES),
    ]);

    let isLive;
    let embedEnabled = true;
    let embedDeepLink = null;

    if (isEmbed) {
      isLive = themeCheck.enabled;
      embedEnabled = isLive;
      embedDeepLink = `https://${shopDomain}/admin/themes/current/editor?context=apps&activateAppId=${apiKey}/${EMBED_HANDLE}`;
    } else {
      isLive = themeCheck.includes(handle);
    }

    const actionUrl = isLive
      ? `https://${shopDomain}`
      : isEmbed
        ? embedDeepLink
        : buildBlockInstallUrl(`https://${shopDomain}/admin/themes/current/editor`, apiKey, handle);

    return data({ widget, branding, widgetSettings, embedEnabled, embedDeepLink, isLive, actionUrl });
  } catch (err) {
    console.error("[widget-editor loader]", err.message);
    return data({ widget, error: true });
  }
};

export const action = async ({ request, params }) => {
  const { admin, session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const { handle } = params;

  const widget = WIDGETS.find((w) => w.handle === handle);
  if (!widget) throw new Response("Not Found", { status: 404 });

  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "save") {
    try {
      const saveData = parseWidgetSavePayload(formData, handle);
      await brandingService.saveWidgetSettings(shopDomain, handle, saveData);
      await syncWidgetMetafields(admin, shopDomain, handle);
      return Response.json({ success: true });
    } catch (err) {
      console.error("[widget-editor action]", err.message);
      return Response.json({ error: "Failed to save widget settings. Please try again." }, { status: 500 });
    }
  }

  return Response.json({ error: "Unknown intent" }, { status: 400 });
};

export default function WidgetEditorPage() {
  const { widget, error, branding, widgetSettings, embedEnabled, embedDeepLink, isLive, actionUrl } =
    useLoaderData();

  // embed widgets (floating-review-tab) have a different prop interface than block widgets
  const isEmbed = widget.type === "embed";

  const {
    styleEnabled,
    styleValues,
    behavior,
    modalValues,
    openSections,
    isDirty,
    effectiveStyles,
    brandingValues,
    saving,
    previewShowPopup,
    previewShowBoth,
    previewShowModal,
    handleStyleToggle,
    handleStyleChange,
    handleBehaviorChange,
    handleModalChange,
    handleReset,
    handleModalReset,
    handleResetTab,
    handleResetPopup,
    handleResetAll,
    toggleSection,
    handleSave,
    handleDiscard,
    handleBack,
  } = useWidgetEditor({ widget, branding, widgetSettings });

  const colorStyleFields = isEmbed ? (WIDGET_STYLE_FIELDS["floating-review-tab"] ?? []) : [];
  const WidgetSettings = WIDGET_SETTINGS_MAP[widget.handle];

  if (error) {
    return (
      <Page fullWidth>
        <Banner
          title="Could not load widget settings"
          tone="critical"
          action={{ content: "Go back", onAction: handleBack }}
        >
          <Text as="p" variant="bodySm">
            There was a problem connecting to the theme API. Go back and try again.
          </Text>
        </Banner>
      </Page>
    );
  }

  return (
    <Page fullWidth>
      <Layout>
        <Layout.Section variant="oneThird">
          <BlockStack gap="300">
            <WidgetEditorHeader widgetName={widget.title} isLive={isLive} onBack={handleBack} />

            {isEmbed ? (
              <>
                {!embedEnabled && <EmbedMissingBanner embedDeepLink={embedDeepLink} />}
                <WidgetSettings
                  behavior={behavior}
                  colorStyleFields={colorStyleFields}
                  styleValues={styleValues}
                  brandingValues={brandingValues}
                  modalValues={modalValues}
                  openSections={openSections}
                  toggleSection={toggleSection}
                  handleBehaviorChange={handleBehaviorChange}
                  handleStyleChange={handleStyleChange}
                  handleModalChange={handleModalChange}
                  handleModalReset={handleModalReset}
                  handleResetTab={handleResetTab}
                  handleResetPopup={handleResetPopup}
                  handleResetAll={handleResetAll}
                />
              </>
            ) : (
              WidgetSettings && (
                <WidgetSettings
                  behavior={behavior}
                  styleEnabled={styleEnabled}
                  styleValues={styleValues}
                  brandingValues={brandingValues}
                  openSections={openSections}
                  toggleSection={toggleSection}
                  handleBehaviorChange={handleBehaviorChange}
                  handleStyleToggle={handleStyleToggle}
                  handleStyleChange={handleStyleChange}
                  handleReset={handleReset}
                />
              )
            )}
          </BlockStack>
        </Layout.Section>

        <Layout.Section>
          <div style={{ position: "sticky", top: "2rem" }}>
            <WidgetPreview
              widget={widget}
              styles={effectiveStyles}
              behavior={behavior}
              isLive={isLive}
              actionUrl={actionUrl}
              previewShowPopup={previewShowPopup}
              previewShowBoth={previewShowBoth}
              previewShowModal={previewShowModal}
              onModalClose={() => toggleSection("button")}
              onModalOpen={() => toggleSection("modal")}
            />
          </div>
        </Layout.Section>
      </Layout>

      <FormSaveBar
        id="widget-editor-save-bar"
        open={isDirty}
        saving={saving}
        onSave={handleSave}
        onDiscard={handleDiscard}
      />
    </Page>
  );
}
