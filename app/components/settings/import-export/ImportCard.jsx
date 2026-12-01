import { UpgradeModal } from "@/components/common";
import { useImportCard } from "@/hooks/useImportCard";
import { IMPORT_UPGRADE_FEATURES, STEP } from "@/utils/constants/import";
import { BlockStack, Card, Divider, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import ImportMappingStep from "./steps/ImportMappingStep";
import ImportProductIdentifierStep from "./steps/ImportProductIdentifierStep";
import ImportProductMapStep from "./steps/ImportProductMapStep";
import ImportResultStep from "./steps/ImportResultStep";
import ImportStepProgress from "./steps/ImportStepProgress";
import ImportTypeSelector from "./steps/ImportTypeSelector";
import ImportUploadStep from "./steps/ImportUploadStep";

export default function ImportCard({ fetcher, canImportExport }) {
  const {
    importType,
    setImportType,
    step,
    upgradeFeature,
    closeUpgradeModal,
    result,
    isSubmitting,
    issueCount,
    alreadyImportedCount,
    isStoreImport,
    importSteps,
    importResultLabel,
    isLoadingProducts,
    productFetchError,
    headerOptions,
    activeImportStep,
    stepProgress,
    templateHref,
    templateFileName,
    uniqueProductValues,
    productOptions,
    matchedCount,
    productMapTotalPages,
    paginatedProductValues,
    headers,
    rowCount,
    fileName,
    columnMap,
    fileError,
    mappingError,
    identifierType,
    autoMatches,
    productOverrides,
    productMapPage,
    setProductMapPage,
    handleGoToUpload,
    handleGoToMapping,
    handleGoToProductIdentifier,
    handleGoToProductMap,
    handleFileDrop,
    handleMappingChange,
    handleProductColumnChange,
    handleIdentifierTypeChange,
    handleProductOverrideChange,
    handleImport,
    handleReset,
    handleViewReviews,
  } = useImportCard({ fetcher, canImportExport });

  return (
    <Card>
      <BlockStack gap="400">
        <BlockStack gap="100">
          <Text variant="headingMd" fontWeight="semibold">
            Import Reviews
          </Text>
          <Text variant="bodySm" tone="subdued">
            Bring in reviews from Generic, Judge.me, or Yotpo CSV files. Spark
            auto-detects your columns, helps match products by handle, URL, ID,
            or SKU, and supports up to 5,000 rows per import.
          </Text>
        </BlockStack>

        <Divider />

        {!importType && <ImportTypeSelector onSelect={setImportType} />}

        {importType && step !== STEP.RESULT && (
          <ImportStepProgress
            step={step}
            importSteps={importSteps}
            activeImportStep={activeImportStep}
            stepProgress={stepProgress}
          />
        )}

        {importType && step === STEP.UPLOAD && (
          <ImportUploadStep
            templateHref={templateHref}
            templateFileName={templateFileName}
            fileName={fileName}
            rowCount={rowCount}
            fileError={fileError}
            hasHeaders={headers.length > 0}
            onDrop={handleFileDrop}
            onNext={handleGoToMapping}
          />
        )}

        {importType && step === STEP.MAPPING && (
          <ImportMappingStep
            headerOptions={headerOptions}
            columnMap={columnMap}
            mappingError={mappingError}
            result={result}
            isStoreImport={isStoreImport}
            rowCount={rowCount}
            isSubmitting={isSubmitting}
            onChange={handleMappingChange}
            onBack={handleGoToUpload}
            onNext={isStoreImport ? handleImport : handleGoToProductIdentifier}
          />
        )}

        {!isStoreImport && step === STEP.PRODUCT_IDENTIFIER && (
          <ImportProductIdentifierStep
            headerOptions={headerOptions}
            columnMap={columnMap}
            identifierType={identifierType}
            isLoadingProducts={isLoadingProducts}
            productFetchError={productFetchError}
            onColumnChange={handleProductColumnChange}
            onIdentifierChange={handleIdentifierTypeChange}
            onBack={handleGoToMapping}
            onNext={handleGoToProductMap}
          />
        )}

        {!isStoreImport && step === STEP.PRODUCT_MAP && (
          <ImportProductMapStep
            uniqueProductValues={uniqueProductValues}
            paginatedProductValues={paginatedProductValues}
            productOptions={productOptions}
            productOverrides={productOverrides}
            autoMatches={autoMatches}
            matchedCount={matchedCount}
            productMapPage={productMapPage}
            productMapTotalPages={productMapTotalPages}
            identifierType={identifierType}
            rowCount={rowCount}
            isSubmitting={isSubmitting}
            productFetchError={productFetchError}
            onChange={handleProductOverrideChange}
            onBack={handleGoToProductIdentifier}
            onImport={handleImport}
            onPageChange={setProductMapPage}
          />
        )}

        {step === STEP.RESULT && result && (
          <ImportResultStep
            result={result}
            importResultLabel={importResultLabel}
            alreadyImportedCount={alreadyImportedCount}
            issueCount={issueCount}
            onReset={handleReset}
            onViewReviews={handleViewReviews}
          />
        )}
      </BlockStack>

      <UpgradeModal
        open={Boolean(upgradeFeature)}
        feature={upgradeFeature ?? IMPORT_UPGRADE_FEATURES.CSV}
        onClose={closeUpgradeModal}
      />
    </Card>
  );
}

ImportCard.propTypes = {
  fetcher: PropTypes.object.isRequired,
  canImportExport: PropTypes.bool.isRequired,
};
