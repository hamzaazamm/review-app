import SettingsQuickLinks from "@/components/settings/welcome/SettingsQuickLinks";
import SettingsSetupChecklist from "@/components/settings/welcome/SettingsSetupChecklist";
import SettingsStatsCard from "@/components/settings/welcome/SettingsStatsCard";
import { reviewRepository } from "@/repositories/review.repository";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { themeService } from "@/services/theme.service";
import { authenticate } from "@/shopify.server";
import { APP_PATHS } from "@/utils/constants/paths";
import { isPlanAtLeast, PLAN_KEYS } from "@/utils/constants/plans";
import { APP_BLOCK_APP_HANDLES } from "@/utils/constants/widgets";
import { buildEmbedDeepLink, buildThemeEditorBase, EMBED_HANDLE, resolveSelectedTheme } from "@/utils/helpers/widgets";
import { BlockStack, Box, Layout, Page } from "@shopify/polaris";
import { useEffect } from "react";
import { useLoaderData, useNavigate, useRouteLoaderData } from "react-router";

export const loader = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const apiKey = process.env.SHOPIFY_API_KEY;

  const [shop, counts, allThemes, embedStatus, installedBlocks] = await Promise.allSettled([
    shopSettingsRepository.getByShop(shopDomain),
    reviewRepository.countByStatus(shopDomain),
    themeService.getAllThemes(admin),
    themeService.getAppEmbedStatus(admin, apiKey, EMBED_HANDLE),
    themeService.getInstalledAppBlocks(admin, APP_BLOCK_APP_HANDLES),
  ]);

  const shopData = shop.status === "fulfilled" ? shop.value : null;
  const countsData = counts.status === "fulfilled" ? counts.value : { published: 0, pending: 0, all: 0 };
  const themes = allThemes.status === "fulfilled" ? allThemes.value : [];
  const embed = embedStatus.status === "fulfilled" ? embedStatus.value : { enabled: false };
  const blocks = installedBlocks.status === "fulfilled" ? installedBlocks.value : [];
  const selectedTheme = resolveSelectedTheme(themes, null);
  const themeEditorBase = buildThemeEditorBase(shopDomain, selectedTheme);

  return {
    checklistStatus: {
      embed: Boolean(embed?.enabled),
      widget: blocks.length > 0,
      smtp: Boolean(shopData?.smtpHost && shopData?.smtpVerifiedAt),
      scheduling: Boolean(shopData?.emailSchedulingEnabled),
      review: (countsData.all ?? 0) > 0,
    },
    stats: {
      publishedReviews: countsData.published ?? 0,
      pendingReviews: countsData.pending ?? 0,
      smtpConfigured: Boolean(shopData?.smtpHost && shopData?.smtpVerifiedAt),
      schedulingEnabled: Boolean(shopData?.emailSchedulingEnabled),
    },
    checklistLinks: {
      embed: buildEmbedDeepLink(themeEditorBase, apiKey, EMBED_HANDLE),
      widget: APP_PATHS.settingsWidgets,
      smtp: APP_PATHS.settingsEmails,
      scheduling: APP_PATHS.settingsRequestScheduling,
      review: APP_PATHS.reviews,
    },
  };
};

export default function SettingsIndexPage() {
  const { shop } = useRouteLoaderData("routes/app");
  const { checklistStatus, stats, checklistLinks } = useLoaderData();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isPlanAtLeast(shop.planName, PLAN_KEYS.PRO)) {
      navigate(APP_PATHS.plans, { replace: true });
    }
  }, [shop.planName, navigate]);

  if (!isPlanAtLeast(shop.planName, PLAN_KEYS.PRO)) {
    return null;
  }

  return (
    <Page title="Settings" fullWidth>
      <Box paddingBlockEnd="800">
      <Layout>
        <Layout.Section>
          <BlockStack gap="400">
              <SettingsSetupChecklist
                status={checklistStatus}
                links={checklistLinks}
                onNavigate={navigate}
              />
            <SettingsQuickLinks onNavigate={navigate} />
          </BlockStack>
        </Layout.Section>

        <Layout.Section variant="oneThird">
          <SettingsStatsCard
            publishedReviews={stats.publishedReviews}
            pendingReviews={stats.pendingReviews}
            planName={shop.planName}
            smtpConfigured={stats.smtpConfigured}
            schedulingEnabled={stats.schedulingEnabled}
          />
        </Layout.Section>
      </Layout>
      </Box>
    </Page>
  );
}
