import { useImportAppModal } from "@/hooks/useImportAppModal";
import {
  BlockStack,
  Button,
  DropZone,
  InlineStack,
  Modal,
  Text,
} from "@shopify/polaris";
import PropTypes from "prop-types";
import ColumnMappingRows from "./ColumnMappingRows";
import ImportDestinationSelector from "./components/ImportDestinationSelector";
import ImportAppResultSummary from "./components/ImportAppResultSummary";

export default function ImportAppModal({ activeApp, open, onClose, fetcher, result }) {
  const {
    importType,
    rowCount,
    fileName,
    columnMap,
    fileError,
    isSubmitting,
    isProductImport,
    hasFile,
    hasHeaders,
    visibleFields,
    headerOptions,
    handleClose,
    handleResetImport,
    handleViewReviews,
    handleDownloadSample,
    handleDrop,
    handleImport,
    handleColumnMapChange,
    handleImportTypeChange,
  } = useImportAppModal({ activeApp, open, onClose, fetcher });

  const hasResult = result?.imported !== undefined;

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={`Import ${activeApp.name} reviews`}
      primaryAction={
        hasResult
          ? { content: "Done", onAction: handleClose }
          : {
            content: rowCount
              ? `Import ${rowCount} review${rowCount !== 1 ? "s" : ""}`
              : "Import reviews",
            onAction: handleImport,
            loading: isSubmitting,
            disabled: !hasFile || isSubmitting,
          }
      }
      secondaryActions={hasResult ? [] : [{ content: "Cancel", onAction: handleClose }]}
      size="large"
    >
      <Modal.Section>
        <BlockStack gap="400">
          <ImportDestinationSelector value={importType} onChange={handleImportTypeChange} />

          <Text variant="bodySm" tone="subdued">
            {isProductImport
              ? "Rows that cannot be matched to Shopify products may be skipped."
              : "Store reviews import without product matching and can be managed from the Reviews page."}
          </Text>

          <InlineStack align="space-between" blockAlign="center" gap="300">
            <Text variant="bodySm" tone="subdued">
              {activeApp.sampleDescription}
            </Text>
            <Button onClick={handleDownloadSample}>Download sample CSV</Button>
          </InlineStack>

          <DropZone
            accept=".csv,text/csv"
            type="file"
            allowMultiple={false}
            onDrop={handleDrop}
          >
            <DropZone.FileUpload
              actionTitle={fileName ? `Replace ${activeApp.name} CSV` : activeApp.dropzoneTitle}
              actionHint="or drop it here"
            />
          </DropZone>

          {fileName && (
            <Text variant="bodySm" tone="subdued">
              {fileName} - {rowCount} row{rowCount !== 1 ? "s" : ""} detected
            </Text>
          )}

          {hasHeaders && (
            <BlockStack gap="300">
              <Text variant="headingSm" fontWeight="semibold">
                Map file columns
              </Text>
              <ColumnMappingRows
                fields={visibleFields}
                headerOptions={headerOptions}
                columnMap={columnMap}
                onChange={handleColumnMapChange}
              />
            </BlockStack>
          )}

          {hasResult && (
            <ImportAppResultSummary
              result={result}
              onReset={handleResetImport}
              onViewReviews={handleViewReviews}
            />
          )}

          {(fileError || result?.error) && (
            <Text variant="bodySm" tone="critical">
              {fileError || result.error}
            </Text>
          )}
        </BlockStack>
      </Modal.Section>
    </Modal>
  );
}

ImportAppModal.propTypes = {
  activeApp: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  fetcher: PropTypes.object.isRequired,
  result: PropTypes.object,
};
