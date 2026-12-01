import { ErrorBanner } from "@/components/banners";
import { UpgradeBanner } from "@/components/common";
import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import { FooterHelpCard } from "@/components/dashboard/footer-help-card";
import {
  DashboardStatsGrid,
  DashboardHeroBanner,
  NeedsAttentionCard,
  QuickActionsCard,
  RatingMiniBar,
  RecentReviewsCard,
  RecommendedAppsCard,
} from "@/components/dashboard";
import { usePersistedBanner } from "@/hooks/usePersistedBanner";
import { brandingRepository } from "@/repositories/branding.repository";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { analyticsService } from "@/services/analytics.service";
import { authenticate } from "@/shopify.server";
import { APP_NAME } from "@/utils/constants/app";
import { BRANDING_DEFAULTS } from "@/utils/constants/branding";
import { EMPTY_DASHBOARD_KPI } from "@/utils/constants/dashboard";
import { APP_PATHS, PUBLIC_PATHS } from "@/utils/constants/paths";
import { PLAN_KEYS, PLANS } from "@/utils/constants/plans";
import { TitleBar } from "@shopify/app-bridge-react";
import { BlockStack, Layout, Page } from "@shopify/polaris";
import { useCallback, useState } from "react";
import { useLoaderData, useNavigate, useNavigation, useRouteLoaderData } from "react-router";

function TitleBarButton(props) {
  return <button {...props} />;
}

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shopDomain = session.shop;

  const settled = await Promise.allSettled([
    analyticsService.getAnalyticsDashboard(shopDomain, {}),
    analyticsService.getRecentReviews(shopDomain, 5),
    shopSettingsRepository.getByShop(shopDomain),
    brandingRepository.getByShop(shopDomain),
  ]);

  const resolve = (result, fallback) =>
    result.status === "fulfilled" ? result.value : fallback;

  const dashData = resolve(settled[0], null);
  const reviews = resolve(settled[1], []);
  const shop = resolve(settled[2], null);
  const branding = resolve(settled[3], null);

  const smtpConfigured = Boolean(shop?.smtpHost && shop?.smtpVerifiedAt);
  const starColor = branding?.starColor ?? BRANDING_DEFAULTS.starColor;
  const error = settled[0].status === "rejected"
    ? "Dashboard data could not be loaded. Please try refreshing."
    : null;

  return {
    kpi: dashData?.kpi ?? EMPTY_DASHBOARD_KPI,
    ratingDistribution: dashData?.ratingDistribution ?? [],
    recentActivity: dashData?.recentActivity ?? null,
    recentReviews: reviews,
    smtpConfigured,
    starColor,
    error,
  };
};

export default function Dashboard() {
  const { kpi, ratingDistribution, recentActivity, recentReviews, smtpConfigured, starColor, error } = useLoaderData();
  const rootData = useRouteLoaderData("routes/app");
  const shop = rootData?.shop;
  const navigate = useNavigate();
  const navigation = useNavigation();

  const plan = shop?.planName || PLAN_KEYS.STARTER;
  const isPro = plan === PLAN_KEYS.PRO;

  const [errorDismissed, setErrorDismissed] = useState(false);
  const [limitBannerDismissed, setLimitBannerDismissed] = usePersistedBanner("spark_banner_dashboard_limit", false);
  const showLimitBanner = !isPro && !limitBannerDismissed && kpi.total >= (PLANS[PLAN_KEYS.STARTER]?.limits?.reviewsPerMonth ?? 200);

  const navigateTo = (path) => navigate(path);
  const isNavigatingTo = (path) =>
    navigation.state !== "idle" && navigation.location?.pathname === path;
  const openCrispChat = useCallback(() => {
    if (typeof window === "undefined") return;
    window.$crisp = window.$crisp || [];
    window.$crisp.push(["do", "chat:open"]);
  }, []);

  return (
    <>
      <TitleBar title={APP_NAME}>
        <TitleBarButton
          icon="apps"
          variant="primary"
          loading={isNavigatingTo(APP_PATHS.settingsWidgets) ? "" : undefined}
          onClick={() => navigateTo(APP_PATHS.settingsWidgets)}
        >
          Install Widgets
        </TitleBarButton>
      </TitleBar>
      <Page fullWidth>
        <BlockStack gap="500">
          {error && !errorDismissed && (
            <ErrorBanner
              title="Could not load dashboard"
              message={error}
              onDismiss={() => setErrorDismissed(true)}
            />
          )}

          {showLimitBanner && (
            <UpgradeBanner
              feature="Unlimited reviews"
              onDismiss={() => setLimitBannerDismissed(true)}
            />
          )}

          <DashboardHeroBanner />

          <DashboardStatsGrid kpi={kpi} recentActivity={recentActivity} />

          <NeedsAttentionCard
            pendingCount={kpi.pending}
            smtpConfigured={smtpConfigured}
            onNavigate={navigateTo}
            isNavigatingTo={isNavigatingTo}
          />

          <Layout>
            <Layout.Section>
              <RecentReviewsCard
                recentReviews={recentReviews}
                onViewAll={() => navigateTo(APP_PATHS.reviews)}
                viewAllLoading={isNavigatingTo(APP_PATHS.reviews)}
                onOpenReview={(id) => navigate(APP_PATHS.reviewDetail(id))}
                onInstallWidgets={() => navigateTo(APP_PATHS.settingsWidgets)}
                installWidgetsLoading={isNavigatingTo(APP_PATHS.settingsWidgets)}
                starColor={starColor}
              />
            </Layout.Section>

            <Layout.Section variant="oneThird">
              <BlockStack gap="400">
                <RatingMiniBar
                  ratingDistribution={ratingDistribution}
                  starColor={starColor}
                />
                <QuickActionsCard
                  onNavigate={navigateTo}
                  isActionLoading={isNavigatingTo}
                />
              </BlockStack>
            </Layout.Section>
          </Layout>

          <RecommendedAppsCard />

          <FooterHelpCard
            isHelpCenterLoading={false}
            onOpenHelpCenter={openCrispChat}
          />
        </BlockStack>

        <AppFooterHelp
          links={[
            { label: "Getting started guide", url: PUBLIC_PATHS.docs },
            { label: "Analytics overview", url: PUBLIC_PATHS.helpAnalytics },
          ]}
        />
      </Page>
    </>
  );
}
