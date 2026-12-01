import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import EmailScopeModal from "@/components/settings/email/EmailScopeModal";
import EmailSettingsSidebar from "@/components/settings/email/EmailSettingsSidebar";
import EmailSmtpModal from "@/components/settings/email/EmailSmtpModal";
import EmailTemplatesModal from "@/components/settings/email/EmailTemplatesModal";
import { fetchShopEmail } from "@/graphql/queries/shop.server";
import { useEmailSettings } from "@/hooks/useEmailSettings";
import { usePersistedBanner } from "@/hooks/usePersistedBanner";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { emailTemplateService } from "@/services/email-template.service";
import { authenticate } from "@/shopify.server";
import { getEmailWorkflowDefaultsForShop } from "@/utils/constants/emailWorkflowDefaults";
import { REQUEST_SCOPE_OPTIONS } from "@/utils/constants/emails";
import { APP_PATHS, PUBLIC_PATHS } from "@/utils/constants/paths";
import { PLAN_KEYS } from "@/utils/constants/plans";
import { requirePlan } from "@/utils/server/billing-gate";
import { handleEmailSettingsAction } from "@/utils/server/email-settings-action.server";
import { Badge, Banner, BlockStack, Button, Card, InlineStack, Layout, Link, List, Page, Text } from "@shopify/polaris";
import { useLoaderData, useNavigate, useRevalidator } from "react-router";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shopDomain = session.shop;

  const shop = await shopSettingsRepository.getByShop(shopDomain);
  requirePlan(shop, PLAN_KEYS.PRO);
  const templates = await emailTemplateService.getOrCreateDefaults(shopDomain);

  const safeSMTP = {
    smtpHost: shop?.smtpHost || "",
    smtpPort: String(shop?.smtpPort || "587"),
    smtpEncryption: shop?.smtpEncryption || "STARTTLS",
    smtpUser: shop?.smtpUser || "",
    smtpFromEmail: shop?.smtpFromEmail || "",
    smtpFromName: shop?.smtpFromName || "",
    smtpConfigured: !!(shop?.smtpHost && shop?.smtpUser && shop?.smtpPass),
    smtpVerifiedAt: shop?.smtpVerifiedAt?.toISOString() || null,
    smtpLastError: shop?.smtpLastError || null,
  };

  const workflowDefaults = getEmailWorkflowDefaultsForShop(shop);

  const scope = {
    emailRequestScope: workflowDefaults.emailRequestScope,
    emailMaxProductsPerOrder: String(workflowDefaults.emailMaxProductsPerOrder),
    emailSkipReviewedProducts: workflowDefaults.emailSkipReviewedProducts,
  };

  const branding = {
    emailLogoUrl: workflowDefaults.emailLogoUrl,
    emailPrimaryColor: workflowDefaults.emailPrimaryColor,
    emailCtaText: workflowDefaults.emailCtaText,
  };

  return { safeSMTP, scope, branding, templates, adminEmail: session.email || "" };
};

export const action = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const formData = await request.formData();
  const adminEmail = session.email || await fetchShopEmail(admin) || "";
  return handleEmailSettingsAction({
    admin,
    shopDomain: session.shop,
    adminEmail,
    formData,
  });
};

export default function EmailSettingsPage() {
  const { safeSMTP, scope, branding: brandingInit, templates } = useLoaderData();
  const navigate = useNavigate();
  const revalidator = useRevalidator();
  const [showBanner, setShowBanner] = usePersistedBanner("spark_banner_emails");

  const {
    smtpState, smtpSetters, smtpStatus,
    scopeState, scopeSetters,
    selectedProvider, handleProviderChange,
    lastData,
    smtpModalOpen, setSmtpModalOpen,
    scopeModalOpen, setScopeModalOpen,
    templateModalOpen, setTemplateModalOpen,
    handleCloseSmtpModal, handleCloseScopeModal,
    isSubmitting,
    submitSMTP, submitVerify, submitTestEmail,
    submitScope,
    submitTemplate, submitTemplateSample,
  } = useEmailSettings({ safeSMTP, scope, brandingInit });

  const scopeLabel = REQUEST_SCOPE_OPTIONS.find((o) => o.value === scopeState.requestScope)?.label ?? scopeState.requestScope;

  return (
    <Page
      title="Email Settings"
      fullWidth
      primaryAction={{
        content: "Request Scheduling",
        onAction: () => navigate(APP_PATHS.settingsRequestScheduling),
      }}
      secondaryActions={[{
        content: showBanner ? "Hide guide" : "Show guide",
        onAction: () => setShowBanner((previous) => !previous),
      }]}
    >
      <Layout>
        <Layout.Section>
          <BlockStack gap="400">
            {showBanner && (
              <Banner title="How email settings work" onDismiss={() => setShowBanner(false)}>
                <BlockStack gap="400">
                  <List type="bullet">
                    <List.Item>
                      SMTP credentials must be configured and verified before any review request emails can be sent.
                    </List.Item>
                    <List.Item>
                      Email format controls how customers receive requests — per order (one email) or per product (separate emails).
                    </List.Item>
                    <List.Item>
                      Template branding (logo, color, CTA) applies to all email templates. Edit templates from the section below.
                    </List.Item>
                    <List.Item>
                      Sending trigger and delay are configured separately on the Request Scheduling page.
                    </List.Item>
                  </List>
                  <Link url={PUBLIC_PATHS.helpEmailTemplates} target="_blank">
                    Learn more in the email templates guide →
                  </Link>
                </BlockStack>
              </Banner>
            )}

            <Card>
              <BlockStack gap="400">
                <Text variant="headingMd" fontWeight="semibold">Configuration</Text>

                {/* SMTP Configuration */}
                <Card>
                  <InlineStack align="space-between" blockAlign="center" gap="300" wrap={false}>
                    <BlockStack gap="100">
                      <InlineStack gap="200" blockAlign="center" align="start">
                        <Text variant="headingMd" fontWeight="semibold">SMTP Configuration</Text>
                        <span>
                          <Badge tone={smtpStatus.badgeTone}>{smtpStatus.badgeLabel}</Badge>
                        </span>
                      </InlineStack>
                      <Text variant="bodySm" tone="subdued">
                        Outgoing mail server used to send review request emails to customers.
                      </Text>
                      {smtpStatus.lastError && (
                        <Text variant="bodySm" tone="critical">{smtpStatus.lastError}</Text>
                      )}
                    </BlockStack>
                    <Button onClick={() => setSmtpModalOpen(true)}>Edit</Button>
                  </InlineStack>
                </Card>

                {/* Request Scope */}
                <Card>
                  <InlineStack align="space-between" blockAlign="center" gap="300" wrap={false}>
                    <BlockStack gap="100">
                      <InlineStack gap="200" blockAlign="center" align="start">
                        <Text variant="headingMd" fontWeight="semibold">Request Scope</Text>
                        <span>
                          <Badge>{scopeLabel}</Badge>
                        </span>
                      </InlineStack>
                      <Text variant="bodySm" tone="subdued">
                        {scopeState.requestScope === "order"
                          ? `One email per order covering up to ${scopeState.maxProducts} product${Number(scopeState.maxProducts) !== 1 ? "s" : ""}.`
                          : "A separate review request email per product."}
                        {scopeState.skipReviewed ? " Already-reviewed products are skipped." : ""}
                      </Text>
                    </BlockStack>
                    <Button onClick={() => setScopeModalOpen(true)}>Edit</Button>
                  </InlineStack>
                </Card>

                {/* Email Templates */}
                <Card>
                  <InlineStack align="space-between" blockAlign="center" gap="300" wrap={false}>
                    <BlockStack gap="100">
                      <Text variant="headingMd" fontWeight="semibold">Email Templates</Text>
                      <Text variant="bodySm" tone="subdued">
                        Customize the look and content of review request emails sent to customers.
                      </Text>
                    </BlockStack>
                    <Button
                      loading={revalidator.state === "loading"}
                      onClick={() => { revalidator.revalidate(); setTemplateModalOpen(true); }}
                    >
                      Edit
                    </Button>
                  </InlineStack>
                </Card>
              </BlockStack>
            </Card>
          </BlockStack>
        </Layout.Section>
        <Layout.Section variant="oneThird">
          <EmailSettingsSidebar />
        </Layout.Section>
      </Layout>

      <EmailSmtpModal
        open={smtpModalOpen}
        onClose={handleCloseSmtpModal}
        state={smtpState}
        setters={smtpSetters}
        status={smtpStatus}
        testResult={lastData}
        selectedProvider={selectedProvider}
        onProviderChange={handleProviderChange}
        isSubmitting={isSubmitting}
        onSave={submitSMTP}
        onVerify={submitVerify}
        onSendTest={submitTestEmail}
      />
      <EmailScopeModal
        open={scopeModalOpen}
        onClose={handleCloseScopeModal}
        state={scopeState}
        setters={scopeSetters}
        saved={lastData?.intent === "save_scope" && lastData?.success}
        isSubmitting={isSubmitting}
        onSave={submitScope}
      />
      <EmailTemplatesModal
        isOpen={templateModalOpen}
        templates={templates}
        branding={{
          logoUrl: brandingInit.emailLogoUrl,
          primaryColor: brandingInit.emailPrimaryColor,
          ctaText: brandingInit.emailCtaText,
        }}
        result={lastData}
        saving={isSubmitting("save_template")}
        sendingSample={isSubmitting("send_template_sample")}
        onClose={() => setTemplateModalOpen(false)}
        onManageScheduling={() => { setTemplateModalOpen(false); navigate(APP_PATHS.settingsRequestScheduling); }}
        onSave={submitTemplate}
        onSendSample={submitTemplateSample}
      />

      <AppFooterHelp
        links={[{ label: "View Email Templates", url: PUBLIC_PATHS.helpEmailTemplates }]}
      />
    </Page>
  );
}
