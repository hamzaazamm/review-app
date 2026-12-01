import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import { EmptyStateCard } from "@/components/common/EmptyStateCard";
import { WidgetCard } from "@/components/settings/widgets/WidgetCard";
import { WidgetsPageSkeleton } from "@/components/skeletons/WidgetsPageSkeleton";
import { useWidgetsPage } from "@/hooks/useWidgetsPage";
import { themeService } from "@/services/theme.service";
import { authenticate } from "@/shopify.server";
import { SUPPORT_GMAIL_COMPOSE_URL } from "@/utils/constants/app";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import { APP_BLOCK_APP_HANDLES } from "@/utils/constants/widgets";
import {
  buildEmbedDeepLink,
  buildThemeActionGroups,
  buildThemeEditorBase,
  EMBED_HANDLE,
  mapWidgets,
  resolveSelectedTheme,
} from "@/utils/helpers/widgets";
import { Banner, BlockStack, Box, InlineGrid, Layout, Page, Text } from "@shopify/polaris";
import { ExternalIcon, LayoutSectionIcon, RefreshIcon } from "@shopify/polaris-icons";
import { data } from "react-router";

export const loader = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const apiKey = process.env.SHOPIFY_API_KEY;
  const themeId = new URL(request.url).searchParams.get("themeId") || null;

  try {
    const [allThemes, embedStatus, installedBlocks] = await Promise.all([
      themeService.getAllThemes(admin),
      themeService.getAppEmbedStatus(admin, apiKey, EMBED_HANDLE, themeId),
      themeService.getInstalledAppBlocks(admin, APP_BLOCK_APP_HANDLES, themeId),
    ]);

    const selectedTheme = resolveSelectedTheme(allThemes, themeId);
    const themeEditorBase = buildThemeEditorBase(shopDomain, selectedTheme);
    const embedDeepLink = buildEmbedDeepLink(themeEditorBase, apiKey, EMBED_HANDLE);
    const widgets = mapWidgets(embedStatus, installedBlocks, themeEditorBase, apiKey, EMBED_HANDLE);

    return data({ themes: allThemes, selectedTheme, embedEnabled: embedStatus.enabled, embedDeepLink, widgets });
  } catch (err) {
    console.error("[widgets loader]", err.message);
    return data({ error: true });
  }
};

export default function WidgetsPage() {
  const {
    error,
    themes,
    selectedTheme,
    embedDeepLink,
    isLoading,
    embedWidget,
    blockWidgets,
    showBanner,
    themeName,
    handleBack,
    handleRefresh,
    handleThemeSelect,
    onDismissBanner,
  } = useWidgetsPage();

  // Single unified list: embed card first, then all theme blocks
  const allWidgets = embedWidget ? [embedWidget, ...blockWidgets] : blockWidgets;

  return (
    <Page
      title="Widgets"
      fullWidth
      backAction={{ content: "Settings", onAction: handleBack }}
      primaryAction={{
        content: "Refresh status",
        icon: RefreshIcon,
        onAction: handleRefresh,
        loading: isLoading,
      }}
      actionGroups={buildThemeActionGroups(themes, selectedTheme, handleThemeSelect)}
    >
      <Box paddingBlockEnd="300">
        <Layout>
          {isLoading ? (
            <WidgetsPageSkeleton />
          ) : error ? (
            <Layout.Section>
              <Banner
                title="Could not load widget status"
                tone="critical"
                action={{ content: "Try again", onAction: handleRefresh }}
              >
                <Text as="p" variant="bodySm">
                  There was a problem connecting to the Shopify theme API. Check your connection and try again.
                </Text>
              </Banner>
            </Layout.Section>
          ) : (
            <Layout.Section>
              <BlockStack gap="400">
                {showBanner && (
                  <Banner
                    title="App embed not enabled in your live theme"
                    tone="warning"
                    action={{
                      content: "Enable in theme editor",
                      icon: ExternalIcon,
                      url: embedDeepLink,
                      external: true,
                    }}
                    onDismiss={onDismissBanner}
                  >
                    <Text as="p" variant="bodySm">
                      The Spark Reviews app embed must be active for all widgets to load on
                      your storefront. Open the theme editor, toggle the embed on, then save.
                    </Text>
                  </Banner>
                )}
                {allWidgets.length > 0 ? (
                  <InlineGrid columns={{ xs: 1, sm: 2, lg: 3, xl: 3 }} gap="400">
                    {allWidgets.map((widget) => (
                      <WidgetCard key={widget.handle} widget={widget} themeName={themeName} />
                    ))}
                  </InlineGrid>
                ) : (
                  <EmptyStateCard
                    icon={LayoutSectionIcon}
                    heading="No widgets available"
                    description="Widgets couldn't be loaded for the selected theme. Try refreshing or selecting a different theme."
                  />
                )}
              </BlockStack>
            </Layout.Section>
          )}
        </Layout>
      </Box>
      <AppFooterHelp
        links={[
          { label: "View widget setup guide", url: PUBLIC_PATHS.helpWidgets },
          { label: "Contact support", url: SUPPORT_GMAIL_COMPOSE_URL },
        ]}
      />
    </Page>
  );
}