import { FormSaveBar } from "@/components/common/FormSaveBar";
import NotificationsForm from "@/components/settings/notifications/NotificationsForm";
import NotificationsSummary from "@/components/settings/notifications/NotificationsSummary";
import { fetchShopEmail } from "@/graphql/queries/shop.server";
import { useNotificationSettings } from "@/hooks/useNotificationSettings";
import { usePersistedBanner } from "@/hooks/usePersistedBanner";
import { shopNotificationSettingsRepository } from "@/repositories/shop-notification-settings.repository";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { authenticate } from "@/shopify.server";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import { getAdminNotifConfigForShop, isValidThreshold, parseNotifEmail } from "@/utils/helpers/notifications";
import { Banner, BlockStack, Box, Button, InlineStack, Layout, Link, Page, Text } from "@shopify/polaris";
import { useLoaderData } from "react-router";

export const loader = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const [notifSettings, shop, shopEmail] = await Promise.all([
    shopNotificationSettingsRepository.getByShop(shopDomain),
    shopSettingsRepository.getByShop(shopDomain),
    fetchShopEmail(admin),
  ]);
  const settings = getAdminNotifConfigForShop(notifSettings);
  const smtpConfigured = Boolean(shop?.smtpHost && shop?.smtpUser && shop?.smtpPass && shop?.smtpVerifiedAt);
  return {
    settings: { ...settings, email1: settings.email1 || shopEmail || "" },
    smtpConfigured,
    shopEmail: shopEmail || "",
  };
};

export const action = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const formData = await request.formData();

  if (formData.get("intent") === "save") {
    await shopNotificationSettingsRepository.update(shopDomain, {
      notifEmail1: parseNotifEmail(formData.get("email1")),
      notifEmail2: parseNotifEmail(formData.get("email2")),
      notifEmail3: parseNotifEmail(formData.get("email3")),
      notifNewReview: formData.get("notifNewReview") === "true",
      notifCopyToCustomerEmail: formData.get("notifCopyToCustomerEmail") === "true",
      notifNegativeThreshold: isValidThreshold(formData.get("notifNegativeThreshold"))
        ? formData.get("notifNegativeThreshold")
        : "none",
      notifNegativeAltEnabled: formData.get("notifNegativeAltEnabled") === "true",
      notifNegativeEmail1: parseNotifEmail(formData.get("negativeEmail1")),
      notifNegativeEmail2: parseNotifEmail(formData.get("negativeEmail2")),
      notifNegativeEmail3: parseNotifEmail(formData.get("negativeEmail3")),
    });
    return Response.json({ success: true });
  }

  return Response.json({ error: "Unknown intent" }, { status: 400 });
};

export default function NotificationsSettingsPage() {
  const { settings, smtpConfigured, shopEmail } = useLoaderData();
  const [showBanner, setShowBanner] = usePersistedBanner("spark_banner_notifications");
  const {
    form,
    handleChange,
    handleSave,
    handleDiscard,
    handleResetCard1,
    handleResetCard2,
    isSaving,
    isDirty,
  } = useNotificationSettings(settings, shopEmail);

  return (
    <Page
      title="Admin notifications"
      fullWidth
      secondaryActions={[{
        content: showBanner ? "Hide guide" : "Show guide",
        onAction: () => setShowBanner((p) => !p),
      }]}
    >
      <FormSaveBar
        id="notif-save-bar"
        open={isDirty}
        saving={isSaving}
        onSave={handleSave}
        onDiscard={handleDiscard}
      />
      <Box paddingBlockEnd="800">
        <Layout>
          <Layout.Section>
            <BlockStack gap="400">
              {showBanner && (
                <Banner
                  title="How admin notifications work"
                  onDismiss={() => setShowBanner(false)}
                >
                  <Text as="p" variant="bodySm">
                    Receive email alerts when customers leave reviews, including negative ones.
                    Configure up to 3 recipient addresses and route critical alerts to a separate inbox.{" "}
                    <Link url={PUBLIC_PATHS.helpNotifications} target="_blank">
                      Learn more →
                    </Link>
                  </Text>
                </Banner>
              )}
              <NotificationsForm
                form={form}
                onChange={handleChange}
                smtpConfigured={smtpConfigured}
                onResetCard1={handleResetCard1}
                onResetCard2={handleResetCard2}
              />
              <InlineStack gap="200" align="end" blockAlign="center">
                <Button variant="secondary" onClick={handleDiscard} disabled={!isDirty || isSaving}>
                  Discard
                </Button>
                <Button
                  variant="primary"
                  onClick={handleSave}
                  loading={isSaving}
                  disabled={!isDirty || isSaving}
                >
                  Save
                </Button>
              </InlineStack>
            </BlockStack>
          </Layout.Section>
          <Layout.Section variant="oneThird">
            <NotificationsSummary form={form} />
          </Layout.Section>
        </Layout>
      </Box>
    </Page>
  );
}
