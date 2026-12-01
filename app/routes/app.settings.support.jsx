import ContactSupportCard from "@/components/settings/support/ContactSupportCard";
import DocumentationCard from "@/components/settings/support/DocumentationCard";
import FaqCard from "@/components/settings/support/FaqCard";
import QuickLinksCard from "@/components/settings/support/QuickLinksCard";
import { APP_PATHS, PUBLIC_PATHS } from "@/utils/constants/paths";
import { useSupportPage } from "@/hooks/useSupportPage";
import { Banner, BlockStack, Box, Layout, Page, Text } from "@shopify/polaris";
import { ExternalIcon } from "@shopify/polaris-icons";

export default function SupportSettingsPage() {
  const {
    isFreePlan,
    bannerDismissed,
    onDismissBanner,
    openFaq,
    onToggleFaq,
    emailCopied,
    onCopyEmail,
  } = useSupportPage();

  return (
    <Page
      title="Support"
      fullWidth
      secondaryActions={[
        {
          content: "View full docs",
          icon: ExternalIcon,
          url: PUBLIC_PATHS.docs,
          external: true,
        },
      ]}
    >
      <Box paddingBlockEnd="800">
        <BlockStack gap="500">
          {isFreePlan && !bannerDismissed && (
            <Banner
              title="Upgrade to Spark Pro for priority support"
              tone="info"
              action={{ content: "View plans", url: APP_PATHS.plans }}
              onDismiss={onDismissBanner}
            >
              <Text variant="bodySm">
                Pro merchants get faster responses and access to review
                migration assistance.
              </Text>
            </Banner>
          )}
          <Layout>
            <Layout.Section variant="oneHalf">
              <ContactSupportCard
                emailCopied={emailCopied}
                onCopyEmail={onCopyEmail}
              />
            </Layout.Section>
            <Layout.Section variant="oneHalf">
              <QuickLinksCard />
            </Layout.Section>
          </Layout>
          <DocumentationCard />
          <FaqCard openFaq={openFaq} onToggle={onToggleFaq} />
        </BlockStack>
      </Box>
    </Page>
  );
}
