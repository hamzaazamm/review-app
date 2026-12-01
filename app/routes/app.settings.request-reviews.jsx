import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import RequestHistoryTable from "@/components/settings/email/RequestHistoryTable";
import WriteReviewBanner from "@/components/settings/request-reviews/WriteReviewBanner";
import { usePersistedBanner } from "@/hooks/usePersistedBanner";
import { useRequestHistoryFilters } from "@/hooks/useRequestHistoryFilters";
import { useRequestReviews } from "@/hooks/useRequestReviews";
import { reviewRequestRepository } from "@/repositories/review-request.repository";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { emailService } from "@/services/email.service";
import { themeService } from "@/services/theme.service";
import { authenticate } from "@/shopify.server";
import {
  REQUEST_HISTORY_PAGE_SIZE,
  REQUEST_REVIEWS_INTENTS,
} from "@/utils/constants/emails";
import { APP_PATHS, PUBLIC_PATHS } from "@/utils/constants/paths";
import { APP_BLOCK_APP_HANDLES } from "@/utils/constants/widgets";
import {
  buildBlockInstallUrl,
  buildThemeEditorBase,
  resolveSelectedTheme,
} from "@/utils/helpers/widgets";
import { PLAN_KEYS } from "@/utils/constants/plans";
import { requirePlan } from "@/utils/server/billing-gate";
import { Banner, BlockStack, Layout, Link, List, Page } from "@shopify/polaris";
import { RefreshIcon } from "@shopify/polaris-icons";
import { useLoaderData, useNavigate, useRevalidator } from "react-router";

export const loader = async ({ request }) => {
  const { session, admin } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const apiKey = process.env.SHOPIFY_API_KEY;

  const url = new URL(request.url);
  const historyPage = Math.max(1, parseInt(url.searchParams.get("hp") || "1", 10));
  const historyStatus = url.searchParams.get("hs") || "all";
  const historySearch = url.searchParams.get("hq") || "";

  const shop = await shopSettingsRepository.getByShop(shopDomain);
  requirePlan(shop, PLAN_KEYS.PRO);

  const [history, allThemes, writeReviewInstalled, pendingCount, failedCount] = await Promise.all([
    emailService.getRequestHistory(shopDomain, {
      status: historyStatus,
      search: historySearch || undefined,
      page: historyPage,
      limit: REQUEST_HISTORY_PAGE_SIZE,
    }),
    themeService.getAllThemes(admin),
    themeService
      .hasAppBlockInProductTemplate(admin, APP_BLOCK_APP_HANDLES, "write-a-review")
      .catch(() => false),
    reviewRequestRepository.countByStatus(shopDomain, "pending").catch(() => 0),
    reviewRequestRepository.countByStatus(shopDomain, "failed").catch(() => 0),
  ]);

  const selectedTheme = resolveSelectedTheme(allThemes, null);
  const themeEditorBase = buildThemeEditorBase(shopDomain, selectedTheme);
  const embedDeepLink = buildBlockInstallUrl(themeEditorBase, apiKey, "write-a-review");

  return {
    smtpConfigured: !!(shop?.smtpHost && shop?.smtpUser && shop?.smtpPass),
    autoSendDelayDays: shop?.emailDelayDays ?? 1,
    autoSendDelayUnit: shop?.emailDelayUnit || "days",
    autoSendTrigger: shop?.emailTrigger || "fulfilled",
    autoSendEnabled: shop?.emailSchedulingEnabled !== false,
    embedEnabled: writeReviewInstalled,
    embedDeepLink,
    history: {
      ...history,
      rows: history.rows.map((row) => {
        const out = { ...row };
        for (const field of ["createdAt", "sentAt", "viewedAt", "clickedAt", "reviewedAt", "scheduledAt", "expiresAt"]) {
          if (out[field] instanceof Date) out[field] = out[field].toISOString();
        }
        return out;
      }),
    },
    historyPage,
    historyStatus,
    historySearch,
    pendingCount,
    failedCount,
  };
};

export const action = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shopDomain = session.shop;
  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === REQUEST_REVIEWS_INTENTS.RESEND) {
    const requestId = formData.get("requestId");
    if (!requestId) return Response.json({ error: "requestId required" }, { status: 400 });
    try {
      await emailService.resendRequest(shopDomain, requestId);
      return Response.json({ success: true, intent });
    } catch (err) {
      return Response.json({ error: err.message }, { status: 400 });
    }
  }

  if (intent === REQUEST_REVIEWS_INTENTS.PROCESS_NOW) {
    try {
      const result = await emailService.processNow(shopDomain);
      return Response.json({ success: true, intent, processed: result?.processed ?? 0 });
    } catch (err) {
      console.error("[settings/request-reviews] processNow error:", err.message);
      return Response.json({ error: err.message }, { status: 400 });
    }
  }

  if (intent === REQUEST_REVIEWS_INTENTS.RETRY_FAILED) {
    await emailService.retryFailedEmails(shopDomain);
    return Response.json({ success: true, intent });
  }

  if (intent === REQUEST_REVIEWS_INTENTS.BULK_RESEND) {
    const ids = formData.getAll("requestIds[]");
    if (!ids.length) return Response.json({ error: "No IDs provided" }, { status: 400 });
    let queued = 0;
    let skipped = 0;
    await Promise.allSettled(
      ids.map(async (id) => {
        try {
          await emailService.resendRequest(shopDomain, id);
          queued++;
        } catch {
          skipped++;
        }
      })
    );
    return Response.json({ success: true, intent, queued, skipped });
  }

  return Response.json({ error: "Unknown intent" }, { status: 400 });
};

export default function RequestReviewsPage() {
  const {
    smtpConfigured,
    autoSendDelayDays,
    autoSendDelayUnit,
    autoSendTrigger,
    autoSendEnabled,
    embedEnabled,
    embedDeepLink,
    history,
    historyPage,
    historyStatus,
    historySearch,
    pendingCount,
    failedCount,
  } = useLoaderData();

  const navigate = useNavigate();
  const { revalidate, state: revalidateState } = useRevalidator();
  const [showBanner, setShowBanner] = usePersistedBanner("spark_banner_review_collection");
  const filters = useRequestHistoryFilters({ historyStatus, historySearch });
  const {
    processNowLoading,
    retryFailedLoading,
    autoSendLabel,
    submitProcessNow,
    submitRetryFailed,
    handleResend,
    resendingId,
    isResendSubmitting,
    handleBulkResend,
    bulkResendLoading,
    bulkResendData,
  } = useRequestReviews({ autoSendEnabled, autoSendDelayDays, autoSendDelayUnit, autoSendTrigger });

  return (
    <Page
      title="Request Reviews"
      fullWidth
      primaryAction={{
        content: "Refresh",
        icon: RefreshIcon,
        loading: revalidateState === "loading",
        onAction: revalidate,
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
              <Banner title="How review requests work" onDismiss={() => setShowBanner(false)}>
                <BlockStack gap="400">
                  <List type="bullet">
                    <List.Item>One request is created per product for each fulfilled order in your email workflow.</List.Item>
                    <List.Item>Track statuses — queued, sent, opened, clicked, reviewed, failed, and expired — in one place.</List.Item>
                    <List.Item>Use &quot;Send pending now&quot; to immediately process emails that are scheduled for a future date — or wait for the scheduler to send them automatically.</List.Item>
                    <List.Item>Resend individual emails the customer has not yet opened from the Actions column. Failed emails can be retried and will re-enter the queue.</List.Item>
                  </List>
                  <Link url={PUBLIC_PATHS.helpRequestReviews} target="_blank">
                    Learn more in the request reviews guide →
                  </Link>
                </BlockStack>
              </Banner>
            )}
            {autoSendEnabled && !smtpConfigured && (
              <Banner
                title="SMTP not configured"
                tone="warning"
                action={{
                  content: "Configure SMTP",
                  onAction: () => navigate(APP_PATHS.settingsEmails),
                }}
              >
                <p>
                  Review requests are being tracked but emails won&apos;t be sent until
                  SMTP is configured in Email Settings.
                </p>
              </Banner>
            )}
            {embedEnabled === false && <WriteReviewBanner embedDeepLink={embedDeepLink} />}
            <BlockStack gap="400">
              <RequestHistoryTable
                rows={history.rows}
                total={history.total}
                page={historyPage}
                limit={REQUEST_HISTORY_PAGE_SIZE}
                statusFilter={filters.statusFilter}
                loadingStatus={filters.loadingStatus}
                searchQuery={filters.searchQuery}
                autoSendLabel={autoSendLabel}
                smtpConfigured={smtpConfigured}
                pendingCount={pendingCount}
                failedCount={failedCount}
                processNowLoading={processNowLoading}
                retryFailedLoading={retryFailedLoading}
                handleResend={handleResend}
                resendingId={resendingId}
                isResendSubmitting={isResendSubmitting}
                handleBulkResend={handleBulkResend}
                bulkResendLoading={bulkResendLoading}
                bulkResendData={bulkResendData}
                onPageChange={filters.onPageChange}
                onStatusChange={filters.onStatusChange}
                onSearchChange={filters.onSearchChange}
                onSearchClear={filters.onSearchClear}
                autoSendEnabled={autoSendEnabled}
                onProcessNow={submitProcessNow}
                onRetryFailed={submitRetryFailed}
                onSetupScheduling={() => navigate(APP_PATHS.settingsRequestScheduling)}
                onViewEmailSettings={() => navigate(APP_PATHS.settingsEmails)}
              />
            </BlockStack>
          </BlockStack>
        </Layout.Section>
      </Layout>
      <AppFooterHelp
        links={[{ label: "View Request Reviews Guide", url: PUBLIC_PATHS.helpRequestReviews }]}
      />
    </Page>
  );
}
