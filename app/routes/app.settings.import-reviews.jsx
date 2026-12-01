import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import ImportAppsHub from "@/components/settings/import-export/ImportAppsHub";
import ImportCsvHub from "@/components/settings/import-export/ImportCsvHub";
import ImportReviewsHub from "@/components/settings/import-export/ImportReviewsHub";
import { reviewRepository } from "@/repositories/review.repository";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { authenticate } from "@/shopify.server";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import { PLAN_KEYS, isPlanAtLeast } from "@/utils/constants/plans";
import { getEffectivePlan } from "@/utils/server/billing-gate";
import { handleImportReviewsAction } from "@/utils/server/import-reviews-action.server";
import { useFetcher, useLoaderData, useSearchParams } from "react-router";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shopDomain = session.shop;

  const [shop, totalReviews] = await Promise.all([
    shopSettingsRepository.getByShop(shopDomain),
    reviewRepository.count(shopDomain),
  ]);

  return {
    totalReviews,
    canImportExport: isPlanAtLeast(getEffectivePlan(shop), PLAN_KEYS.PRO),
  };
};

export const action = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const formData = await request.formData();
  return handleImportReviewsAction({ admin, shopDomain: session.shop, formData });
};

export default function ImportReviewsPage() {
  const { totalReviews, canImportExport } = useLoaderData();
  const [searchParams] = useSearchParams();
  const exportFetcher = useFetcher();
  const view = searchParams.get("view");

  const content = view === "csv"
    ? <ImportCsvHub canImportExport={canImportExport} />
    : view === "apps"
      ? <ImportAppsHub canImportExport={canImportExport} />
      : (
        <ImportReviewsHub
          totalReviews={totalReviews}
          canImportExport={canImportExport}
          exportFetcher={exportFetcher}
        />
      );

  return (
    <>
      {content}
      <AppFooterHelp
        links={[{ label: "View Import Reviews Guide", url: PUBLIC_PATHS.helpImportReviews }]}
      />
    </>
  );
}
