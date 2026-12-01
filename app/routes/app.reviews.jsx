import { ErrorBanner } from "@/components/banners";
import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import ReviewsSummaryCards from "@/components/reviews/ReviewsSummaryCards";
import ReviewsTable from "@/components/reviews/reviews-table";
import { brandingRepository } from "@/repositories/branding.repository";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { couponService } from "@/services/coupon.service";
import { REVIEWS_PAGE_SIZE, reviewService } from "@/services/review.service";
import { themeService } from "@/services/theme.service";
import { authenticate } from "@/shopify.server";
import { SUPPORT_GMAIL_COMPOSE_URL } from "@/utils/constants/app";
import { APP_PATHS, PUBLIC_PATHS } from "@/utils/constants/paths";
import { BULK_INTENT_TO_STATUS } from "@/utils/constants/reviews";
import { APP_BLOCK_APP_HANDLES } from "@/utils/constants/widgets";
import { buildReviewsCsvFilename, downloadCsv, generateCsv } from "@/utils/helpers/csv";
import { getReviewFiltersFromUrl } from "@/utils/helpers/reviewFilters";
import { EMBED_HANDLE } from "@/utils/helpers/widgets";
import { syncMetafieldsForProducts } from "@/utils/server/metafield-sync";
import { useAppBridge } from "@shopify/app-bridge-react";
import { Badge, BlockStack, Box, Page } from "@shopify/polaris";
import { ExportIcon, PlusIcon } from "@shopify/polaris-icons";
import { useCallback, useEffect, useState } from "react";
import { useFetcher, useLoaderData, useNavigate, useNavigation } from "react-router";

export const loader = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const apiKey = process.env.SHOPIFY_API_KEY;

  const url = new URL(request.url);
  const filters = getReviewFiltersFromUrl(url);

  const settled = await Promise.allSettled([
    reviewService.getReviews({ shopDomain }, filters),
    reviewService.getTabCounts(shopDomain),
    reviewService.getReviewSummary(shopDomain, filters),
    shopSettingsRepository.getByShop(shopDomain),
    brandingRepository.getByShop(shopDomain),
    themeService.getAppEmbedStatus(admin, apiKey, EMBED_HANDLE),
    themeService.getInstalledAppBlocks(admin, APP_BLOCK_APP_HANDLES),
  ]);

  const resolve = (result, fallback) =>
    result.status === "fulfilled" ? result.value : fallback;

  const reviewsData = resolve(settled[0], { reviews: [], total: 0, pageSize: REVIEWS_PAGE_SIZE });
  const tabCounts = resolve(settled[1], { all: 0, pending: 0, published: 0, rejected: 0, spam: 0, archived: 0 });
  const summary = resolve(settled[2], null);
  const shop = resolve(settled[3], null);
  const branding = resolve(settled[4], null);
  const embedStatus = resolve(settled[5], { enabled: false });
  const blocks = resolve(settled[6], []);

  const loaderError = settled[0].status === "rejected"
    ? "Reviews could not be loaded. Please try refreshing."
    : null;

  return {
    reviews: reviewsData.reviews,
    total: reviewsData.total,
    page: filters.page,
    pageSize: reviewsData.pageSize,
    tabCounts,
    summary,
    moderationMode: shop?.moderationMode ?? "auto_publish",
    starColor: branding?.starColor ?? "#f5a623",
    hasWidgetsAdded: Boolean(embedStatus.enabled || blocks.length),
    error: loaderError,
  };
};

export const action = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const shopDomain = session.shop;

  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "export_csv") {
    const exportMode = formData.get("exportMode") || "filtered";
    const payloadFilters = JSON.parse(formData.get("filters") || "{}");
    const exportFilters =
      exportMode === "filtered" ? payloadFilters :
        exportMode === "published" || exportMode === "rejected" ? { status: exportMode } :
          {};

    const reviews = await reviewService.getReviewsForExport(shopDomain, exportFilters);

    const csv = generateCsv(reviews);
    return Response.json({ intent: "export_csv", exportMode, csv });
  }

  if (intent === "bulk_export") {
    const reviewIds = JSON.parse(formData.get("reviewIds") || "[]");
    if (!reviewIds.length) return Response.json({ error: "No reviews selected" }, { status: 400 });
    const affected = await reviewService.getManyByIds(shopDomain, reviewIds);
    const csv = generateCsv(affected);
    return Response.json({ intent: "bulk_export", csv });
  }

  const reviewIds = JSON.parse(formData.get("reviewIds") || "[]");

  if (!reviewIds.length) {
    return Response.json({ error: "No reviews selected" }, { status: 400 });
  }

  if (intent === "bulk_delete") {
    const affected = await reviewService.getManyByIds(shopDomain, reviewIds);
    await reviewService.bulkDelete(shopDomain, reviewIds);
    await syncMetafieldsForProducts(admin, shopDomain, affected);
    return Response.json({ success: true });
  }

  const newStatus = BULK_INTENT_TO_STATUS[intent];
  if (newStatus) {
    const affected = await reviewService.getManyByIds(shopDomain, reviewIds);
    await reviewService.bulkUpdateStatus(shopDomain, reviewIds, newStatus);
    await syncMetafieldsForProducts(admin, shopDomain, affected);

    if (intent === "bulk_approve") {
      const shop = await shopSettingsRepository.getByShop(shopDomain);
      if (shop?.couponEnabled) {
        const reviewsWithEmail = affected.filter((r) => r.email);
        await Promise.all(
          reviewsWithEmail.map((r) =>
            couponService
              .issueCoupon(admin, shopDomain, r, shop)
              .catch((err) => console.error(`[reviews] coupon for ${r.id} failed:`, err.message))
          )
        );
      }
    }

    return Response.json({ success: true });
  }

  return Response.json({ error: "Unknown intent" }, { status: 400 });
};

export default function ReviewsPage() {
  const {
    reviews,
    total,
    page,
    pageSize,
    tabCounts,
    summary,
    moderationMode,
    starColor,
    hasWidgetsAdded,
    error,
  } = useLoaderData();
  const navigate = useNavigate();
  const navigation = useNavigation();
  const shopify = useAppBridge();
  const exportFetcher = useFetcher();
  const isExporting = exportFetcher.state === "submitting";

  const [widgetNavSource, setWidgetNavSource] = useState(null);
  const [navSource, setNavSource] = useState(null);

  const isNavActive = useCallback(
    (path) => navigation.state === "loading" && navigation.location?.pathname === path,
    [navigation],
  );

  const isWidgetNavActive = isNavActive(APP_PATHS.settingsWidgets);
  const isTableLoading = isNavActive(APP_PATHS.reviews);

  useEffect(() => {
    if (navigation.state === "idle") {
      setWidgetNavSource(null);
      setNavSource(null);
    }
  }, [navigation.state]);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("deleted") !== "1") return;

    shopify.toast.show("Review deleted");
    url.searchParams.delete("deleted");
    navigate(`${url.pathname}${url.search}`, { replace: true });
  }, [navigate, shopify]);

  const handleAddWidgets = useCallback(
    (source) => {
      setWidgetNavSource(source);
      navigate(APP_PATHS.settingsWidgets);
    },
    [navigate],
  );

  const handleNavAction = useCallback(
    (source, path) => {
      setNavSource(source);
      navigate(path);
    },
    [navigate],
  );

  useEffect(() => {
    const csv = exportFetcher.data?.intent === "export_csv" ? exportFetcher.data.csv : null;
    if (!csv) return;
    downloadCsv(csv, buildReviewsCsvFilename(exportFetcher.data.exportMode));
  }, [exportFetcher.data]);

  const handleExport = useCallback((exportMode) => {
    const url = new URL(window.location.href);
    const filters = getReviewFiltersFromUrl(url);
    delete filters.page;
    exportFetcher.submit(
      { intent: "export_csv", exportMode, filters: JSON.stringify(filters) },
      { method: "POST" }
    );
  }, [exportFetcher]);

  return (
    <Page
      title="Reviews"
      titleMetadata={
        moderationMode === "auto_publish"
          ? <Badge tone="success">Auto-publish: On</Badge>
          : <Badge tone="warning">Manual moderation</Badge>
      }
      fullWidth
      backAction={{ content: "Dashboard", onAction: () => navigate(APP_PATHS.home) }}
      secondaryActions={[
        {
          content: "Import",
          loading: navSource === "import" && isNavActive(APP_PATHS.settingsImportReviews),
          onAction: () => handleNavAction("import", APP_PATHS.settingsImportReviews),
        },
        {
          content: "Publish and moderate",
          loading: navSource === "moderation" && isNavActive(APP_PATHS.settingsModeration),
          onAction: () => handleNavAction("moderation", APP_PATHS.settingsModeration),
        },
        {
          content: "Edit product review groups",
          loading: navSource === "products" && isNavActive(APP_PATHS.settingsProductManagement),
          onAction: () => handleNavAction("products", APP_PATHS.settingsProductManagement),
        },
      ]}
      actionGroups={[{
        title: isExporting ? "Exporting..." : "Export",
        icon: ExportIcon,
        disabled: isExporting,
        actions: [
          { content: "Export filtered reviews", onAction: () => handleExport("filtered") },
          { content: "Export all reviews", onAction: () => handleExport("all") },
          { content: "Export published reviews", onAction: () => handleExport("published") },
          { content: "Export rejected reviews", onAction: () => handleExport("rejected") },
        ],
      }]}
      primaryAction={hasWidgetsAdded ? undefined : {
        content: "Add Widgets",
        icon: PlusIcon,
        loading: widgetNavSource === "header" && isWidgetNavActive,
        onAction: () => handleAddWidgets("header"),
      }}
    >
      <BlockStack gap="400">
        {error && (
          <ErrorBanner
            title="Could not load reviews"
            message={error}
          />
        )}
        <ReviewsSummaryCards summary={summary} />
        <Box paddingBlockEnd={'200'}>
          <ReviewsTable
            reviews={reviews}
            total={total}
            page={page}
            pageSize={pageSize}
            tabCounts={tabCounts}
            starColor={starColor}
            onRowClick={(id) => navigate(APP_PATHS.reviewDetail(id))}
            onAddWidgets={() => handleAddWidgets("emptyState")}
            addWidgetsLoading={widgetNavSource === "emptyState" && isWidgetNavActive}
            showAddWidgetsAction={!hasWidgetsAdded}
            loading={isTableLoading}
          />
        </Box>
      </BlockStack>
      <AppFooterHelp
        links={[
          { label: "How to request reviews", url: PUBLIC_PATHS.helpRequestReviews },
          { label: "Contact support", url: SUPPORT_GMAIL_COMPOSE_URL },
        ]}
      />
    </Page>
  );
}
