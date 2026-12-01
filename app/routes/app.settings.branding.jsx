import { FormSaveBar } from "@/components/common";
import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import BrandingPreview from "@/components/settings/branding/BrandingPreview";
import BrandingSettingsForm from "@/components/settings/branding/BrandingSettingsForm";
import { setWidgetStylesMetafield } from "@/graphql/mutations/metafield.server";
import { fetchShopId } from "@/graphql/queries/shop.server";
import { useBrandingSettings } from "@/hooks/useBrandingSettings";
import { usePersistedBanner } from "@/hooks/usePersistedBanner";
import { brandingService } from "@/services/branding.service";
import { authenticate } from "@/shopify.server";
import { WIDGET_STYLE_KEY_MAP } from "@/utils/constants/metafields";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import { Banner, BlockStack, Layout, Page, Text } from "@shopify/polaris";
import { useLoaderData } from "react-router";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const branding = await brandingService.getBranding(session.shop);
  return { branding };
};

export const action = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "save") {
    await brandingService.saveBranding(shopDomain, {
      starColor: formData.get("starColor"),
      primaryColor: formData.get("primaryColor"),
      textColor: formData.get("textColor"),
      bgColor: formData.get("bgColor"),
      borderColor: formData.get("borderColor"),
      borderRadius: parseInt(formData.get("borderRadius"), 10),
    });

    const shopGid = await fetchShopId(admin);
    if (shopGid) {
      const blockHandles = Object.keys(WIDGET_STYLE_KEY_MAP);
      await Promise.all(
        blockHandles.map(async (handle) => {
          const styles = await brandingService.getEffectiveStyles(shopDomain, handle);
          await setWidgetStylesMetafield(admin, shopGid, WIDGET_STYLE_KEY_MAP[handle], styles);
        })
      );
    }

    return Response.json({ success: true });
  }

  return Response.json({ error: "Unknown intent" }, { status: 400 });
};

export default function BrandingSettingsPage() {
  const { branding } = useLoaderData();
  const [showBanner, setShowBanner] = usePersistedBanner("spark_banner_branding");
  const {
    form,
    handleChange,
    handleSave,
    handleDiscard,
    handleResetToDefaults,
    handleSelectPreset,
    isSaving,
    isDirty,
  } = useBrandingSettings(branding);

  return (
    <Page
      title="Branding"
      fullWidth
      secondaryActions={[{
        content: showBanner ? "Hide help" : "Show help",
        onAction: () => setShowBanner((v) => !v),
      }]}
    >
      <FormSaveBar
        id="branding-save-bar"
        open={isDirty}
        saving={isSaving}
        onSave={handleSave}
        onDiscard={handleDiscard}
      />

      <BlockStack gap="400">
        {showBanner && (
          <Banner
            title="Global widget styling"
            tone="info"
            onDismiss={() => setShowBanner(false)}
          >
            <Text as="p">
              Branding controls the default look for all Spark Reviews widgets. Widget-specific
              styles still override these global defaults. After saving, widget style metafields
              are resynced automatically for the storefront.
            </Text>
          </Banner>
        )}

        <Layout>
          <Layout.Section variant="oneHalf">
            <BrandingSettingsForm
              form={form}
              onChange={handleChange}
              onReset={handleResetToDefaults}
              onSelectPreset={handleSelectPreset}
            />
          </Layout.Section>
          <Layout.Section variant="oneHalf">
            <BrandingPreview form={form} />
          </Layout.Section>
        </Layout>
      </BlockStack>

      <AppFooterHelp
        links={[{ label: "Learn more about branding", url: PUBLIC_PATHS.helpBranding }]}
      />
    </Page>
  );
}
