import { AccentCard, IconTile } from "@/components/common";
import { IMPORT_ACTION_INTENTS, IMPORT_UPGRADE_FEATURES } from "@/utils/constants/import";
import {
  buildReviewsCsvFilename,
  downloadCsv,
  normalizeCsvFilename,
} from "@/utils/helpers/csv";
import {
  Badge,
  BlockStack,
  Box,
  Button,
  Divider,
  InlineStack,
  Text,
} from "@shopify/polaris";
import { useAppBridge } from "@shopify/app-bridge-react";
import { ExportIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import { useCallback, useEffect, useState } from "react";
import ExportConfirmationModal from "../modals/ExportConfirmationModal";

export default function ExportOptionCard({
  fetcher,
  totalReviews,
  canImportExport,
  onUpgrade,
}) {
  const shopify = useAppBridge();
  const isExporting = fetcher.state !== "idle";
  const defaultFilename = buildReviewsCsvFilename("export");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [filename, setFilename] = useState(defaultFilename);
  const normalizedFilename = normalizeCsvFilename(filename, defaultFilename);

  useEffect(() => {
    const csv = fetcher.data?.intent === IMPORT_ACTION_INTENTS.EXPORT ? fetcher.data.csv : null;
    if (csv) {
      downloadCsv(csv, normalizedFilename);
      shopify.toast.show(
        `${totalReviews === 1 ? "1 review" : `${totalReviews.toLocaleString()} reviews`} exported`
      );
      setConfirmOpen(false);
    }
  }, [fetcher.data, normalizedFilename, shopify, totalReviews]);

  const openConfirmation = useCallback(() => {
    setFilename(defaultFilename);
    setConfirmOpen(true);
  }, [defaultFilename]);

  const handleConfirmExport = useCallback(() => {
    fetcher.submit({ intent: IMPORT_ACTION_INTENTS.EXPORT }, { method: "POST" });
  }, [fetcher]);

  const handleExportClick = useCallback(() => {
    if (!canImportExport) {
      onUpgrade(IMPORT_UPGRADE_FEATURES.CSV_EXPORT);
      return;
    }
    openConfirmation();
  }, [canImportExport, onUpgrade, openConfirmation]);

  return (
    <AccentCard accentColor="#0891B2">
      <BlockStack gap="400">
        <InlineStack gap="400" align="space-between" blockAlign="start" wrap={false}>
          <InlineStack gap="400" blockAlign="start" wrap={false}>
            <IconTile
              source={ExportIcon}
              tone="info"
              bgColor="bg-fill-info-secondary"
            />
            <BlockStack gap="150">
              <InlineStack gap="200" blockAlign="center">
                <Text variant="headingMd" as="h2">
                  Export reviews to CSV
                </Text>
                <Badge tone="info">CSV</Badge>
              </InlineStack>
              <Text variant="bodySm" tone="subdued">
                Download all your reviews as a CSV file. Perfect for backups,
                migrations, or analysis in a spreadsheet.
              </Text>
            </BlockStack>
          </InlineStack>
          <Box
            minWidth="140px"
            padding="300"
            borderWidth="025"
            borderColor="border"
            borderRadius="200"
            background="bg-surface-secondary"
          >
            <BlockStack gap="050" inlineAlign="center">
              <Text variant="heading2xl" as="p" fontWeight="bold">
                {totalReviews.toLocaleString()}
              </Text>
              <Text variant="bodySm" tone="subdued" alignment="center">
                review{totalReviews !== 1 ? "s" : ""} ready to export
              </Text>
            </BlockStack>
          </Box>
        </InlineStack>
        <Divider />
        <InlineStack align="end">
          <Button
            tone="success"
            loading={isExporting}
            disabled={isExporting || totalReviews === 0}
            icon={ExportIcon}
            onClick={handleExportClick}
          >
            {totalReviews === 0 ? "No reviews to export" : "Export to CSV"}
          </Button>
        </InlineStack>
      </BlockStack>

      <ExportConfirmationModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        filename={filename}
        totalReviews={totalReviews}
        loading={isExporting}
        onFilenameChange={setFilename}
        onConfirm={handleConfirmExport}
      />
    </AccentCard>
  );
}

ExportOptionCard.propTypes = {
  fetcher: PropTypes.object.isRequired,
  totalReviews: PropTypes.number.isRequired,
  canImportExport: PropTypes.bool.isRequired,
  onUpgrade: PropTypes.func.isRequired,
};
