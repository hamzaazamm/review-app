import { SpreadsheetIcon, UpgradeModal } from "@/components/common";
import { usePersistedBanner } from "@/hooks/usePersistedBanner";
import { IMPORT_UPGRADE_FEATURES } from "@/utils/constants/import";
import { APP_PATHS } from "@/utils/constants/paths";
import { Banner, BlockStack, List, Page } from "@shopify/polaris";
import { AppsIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import { useState } from "react";
import { useNavigate, useNavigation } from "react-router";
import ExportOptionCard from "./components/ExportOptionCard";
import ImportOptionCard from "./components/ImportOptionCard";
import ImportSectionLabel from "./components/ImportSectionLabel";
import ReviewAppBadges from "./components/ReviewAppBadges";

export default function ImportReviewsHub({ totalReviews, canImportExport, exportFetcher }) {
  const navigate = useNavigate();
  const navigation = useNavigation();
  const [showBanner, setShowBanner] = usePersistedBanner("spark_banner_import_reviews");
  const [upgradeFeature, setUpgradeFeature] = useState(null);

  const navTarget =
    navigation.state === "loading"
      ? (navigation.location?.pathname ?? "") + (navigation.location?.search ?? "")
      : "";

  const isCsvNavigation = navTarget === APP_PATHS.settingsImportExport;
  const isAppsNavigation = navTarget === APP_PATHS.settingsImportApps;

  return (
    <Page
      title="Import & Export reviews"
      fullWidth
      secondaryActions={[{
        content: showBanner ? "Hide guide" : "Show guide",
        onAction: () => setShowBanner((previous) => !previous),
      }]}
    >
      <BlockStack gap="500">
        {showBanner && (
          <Banner title="How importing reviews works" onDismiss={() => setShowBanner(false)}>
            <List type="bullet">
              <List.Item>
                Import reviews from a spreadsheet or a supported review app export.
              </List.Item>
              <List.Item>
                Choose product reviews when rows should appear on product pages.
              </List.Item>
              <List.Item>
                Choose store reviews when product data does not match Shopify.
              </List.Item>
              <List.Item>
                Export anytime to keep a CSV backup of your review data.
              </List.Item>
            </List>
          </Banner>
        )}

        <BlockStack gap="200">
          <ImportSectionLabel>Choose how to bring reviews in</ImportSectionLabel>
          <ImportOptionCard
            accentColor="var(--p-color-bg-fill-success)"
            icon={SpreadsheetIcon}
            iconTone="success"
            iconBackground="bg-fill-success-secondary"
            title="From a spreadsheet CSV"
            badge="CSV"
            badgeTone="success"
            description="Import reviews from any spreadsheet. Map columns, product identifiers, ratings, comments, dates, and replies exactly how you need them."
            highlights={["Any CSV", "Product or store reviews", "Column mapping"]}
            buttonContent="Import from CSV"
            buttonVariant="primary"
            buttonLoading={isCsvNavigation}
            buttonDisabled={isCsvNavigation || isAppsNavigation}
            onAction={() => {
              if (!canImportExport) {
                setUpgradeFeature(IMPORT_UPGRADE_FEATURES.CSV);
                return;
              }
              navigate(APP_PATHS.settingsImportExport);
            }}
          />
          <ImportOptionCard
            accentColor="var(--p-color-bg-fill-magic)"
            icon={AppsIcon}
            iconTone="magic"
            iconBackground="bg-fill-magic-secondary"
            title="From review apps"
            badge="Apps"
            badgeTone="magic"
            description="Migrate your reviews from popular platforms like Judge.me, AliExpress, Loox, Stamped, Ryviu, and more."
            highlights={["Judge.me", "AliExpress", "Product matching optional"]}
            buttonContent="Choose review app"
            buttonLoading={isAppsNavigation}
            buttonDisabled={isCsvNavigation || isAppsNavigation}
            onAction={() => {
              if (!canImportExport) {
                setUpgradeFeature(IMPORT_UPGRADE_FEATURES.REVIEW_APP);
                return;
              }
              navigate(APP_PATHS.settingsImportApps);
            }}
          >
            <ReviewAppBadges />
          </ImportOptionCard>
        </BlockStack>

        <BlockStack gap="200">
          <ImportSectionLabel>Back up your reviews</ImportSectionLabel>
          <ExportOptionCard
            fetcher={exportFetcher}
            totalReviews={totalReviews}
            canImportExport={canImportExport}
            onUpgrade={setUpgradeFeature}
          />
        </BlockStack>
      </BlockStack>

      <UpgradeModal
        open={Boolean(upgradeFeature)}
        feature={upgradeFeature ?? IMPORT_UPGRADE_FEATURES.IMPORT_EXPORT}
        onClose={() => setUpgradeFeature(null)}
      />
    </Page>
  );
}

ImportReviewsHub.propTypes = {
  totalReviews: PropTypes.number.isRequired,
  canImportExport: PropTypes.bool.isRequired,
  exportFetcher: PropTypes.object.isRequired,
};
