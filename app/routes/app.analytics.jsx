import {
  AnalyticsKpiGrid,
  RatingDistributionCard,
  RecentActivityCard,
  RequestFunnelCard,
  ReviewsByStatusCard,
  SourceBreakdownCard,
  TopProductsCard,
} from "@/components/analytics";
import { ErrorBanner } from "@/components/banners";
import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import { useAnalytics } from "@/hooks/useAnalytics";
import { brandingRepository } from "@/repositories/branding.repository";
import { analyticsService } from "@/services/analytics.service";
import { authenticate } from "@/shopify.server";
import { ANALYTICS_DATE_PRESETS, EMPTY_ANALYTICS_DATA } from "@/utils/constants/analytics";
import { BRANDING_DEFAULTS } from "@/utils/constants/branding";
import { APP_PATHS, PUBLIC_PATHS } from "@/utils/constants/paths";
import { getAnalyticsFiltersFromUrl } from "@/utils/helpers/analytics";
import { BlockStack, Layout, Page } from "@shopify/polaris";
import { useLoaderData, useNavigate } from "react-router";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shopDomain = session.shop;

  const filters = getAnalyticsFiltersFromUrl(new URL(request.url));

  const [data, branding] = await Promise.allSettled([
    analyticsService.getAnalyticsDashboard(shopDomain, filters),
    brandingRepository.getByShop(shopDomain),
  ]);

  const starColor = branding.status === "fulfilled"
    ? (branding.value?.starColor ?? BRANDING_DEFAULTS.starColor)
    : BRANDING_DEFAULTS.starColor;

  if (data.status === "rejected") {
    console.error("[analytics.loader] failed:", data.reason?.message);
    return {
      ...EMPTY_ANALYTICS_DATA,
      filters,
      starColor,
      error: "Analytics data could not be loaded. Please try again.",
    };
  }

  return { ...data.value, filters, starColor, error: null };
};

export default function AnalyticsPage() {
  const {
    error,
    kpi,
    byStatus,
    ratingDistribution,
    topProducts,
    sourceBreakdown,
    recentActivity,
    requestFunnel,
    filters,
    starColor,
  } = useLoaderData();

  const navigate = useNavigate();

  const {
    dismissed,
    setDismissed,
    isAnalyticsLoading,
    loadingKey,
    navigateToReviews,
    handleDatePresetChange,
    handleKpiDrillDown,
  } = useAnalytics(filters);

  return (
    <Page
      title="Analytics"
      fullWidth
      backAction={{ content: "Dashboard", onAction: () => navigate(APP_PATHS.home) }}
      actionGroups={[{
        title: filters.dateLabel,
        loading: isAnalyticsLoading,
        actions: ANALYTICS_DATE_PRESETS.map(({ label, value }) => ({
          content: label,
          active: value === filters.datePreset,
          onAction: () => handleDatePresetChange(value),
        })),
      }]}
    >
      <BlockStack gap="400">
        {error && !dismissed && (
          <ErrorBanner
            title="Could not load analytics"
            message={error}
            onDismiss={() => setDismissed(true)}
          />
        )}
        <AnalyticsKpiGrid
          kpi={kpi}
          onDrillDown={handleKpiDrillDown}
          loadingKey={loadingKey}
        />
        <Layout>
          <Layout.Section>
            <BlockStack gap="400">
              <RatingDistributionCard
                ratingDistribution={ratingDistribution}
                onDrillDown={(rating) => navigateToReviews({ rating: String(rating) }, `rating-${rating}`)}
                loadingKey={loadingKey}
                starColor={starColor}
              />
              <RequestFunnelCard requestFunnel={requestFunnel} progressColor={starColor} />
              <TopProductsCard
                topProducts={topProducts}
                onDrillDown={(productTitle) => navigateToReviews({ query: productTitle }, `product-${productTitle}`)}
                loadingKey={loadingKey}
                starColor={starColor}
              />
            </BlockStack>
          </Layout.Section>
          <Layout.Section variant="oneThird">
            <BlockStack gap="400">
              <RecentActivityCard recentActivity={recentActivity} />
              <ReviewsByStatusCard
                byStatus={byStatus}
                total={kpi.total}
                onDrillDown={(status) => navigateToReviews({ status }, `status-${status}`)}
                loadingKey={loadingKey}
              />
              <SourceBreakdownCard
                sourceBreakdown={sourceBreakdown}
                onDrillDown={(source) => navigateToReviews({ source }, `source-${source}`)}
                loadingKey={loadingKey}
                progressColor={starColor}
              />
            </BlockStack>
          </Layout.Section>
        </Layout>
        <AppFooterHelp
          links={[{ label: "Learn more about Analytics", url: PUBLIC_PATHS.helpAnalytics }]}
        />
      </BlockStack>
    </Page>
  );
}
