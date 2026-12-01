import { BlockStack, Button, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import { ErrorBanner } from "@/components/banners";
import { IMPORT_FIELDS } from "@/utils/helpers/csv";
import ColumnMappingRows from "../ColumnMappingRows";

export default function ImportMappingStep({
    headerOptions,
    columnMap,
    mappingError,
    result,
    isStoreImport,
    rowCount,
    isSubmitting,
    onChange,
    onBack,
    onNext,
}) {
    return (
        <BlockStack gap="400">
            <BlockStack gap="100">
                <Text variant="headingSm" as="h3">
                    Map review fields
                </Text>
                <Text variant="bodySm" tone="subdued">
                    Match your CSV columns to Spark review fields. Required fields are marked, and auto-detected mappings are pre-filled.
                </Text>
                <Text variant="bodySm" tone="subdued">
                    {isStoreImport
                        ? "Store reviews do not need product columns."
                        : "Product reviews need product matching in the next step."}
                </Text>
            </BlockStack>

            <ColumnMappingRows
                fields={IMPORT_FIELDS}
                headerOptions={headerOptions}
                columnMap={columnMap}
                onChange={onChange}
                labelWidth={210}
            />

            {mappingError && (
                <Text variant="bodySm" tone="critical">
                    {mappingError}
                </Text>
            )}

            {result?.error && <ErrorBanner title="Import failed" message={result.error} />}

            {result?.errors?.length > 0 && (
                <ErrorBanner
                    title={`${result.errors.length} row(s) failed`}
                    message={result.errors.slice(0, 5).join(" | ")}
                />
            )}

            <InlineStack gap="200" align="start">
                <Button onClick={onBack} disabled={isSubmitting}>
                    Back
                </Button>
                <Button
                    variant="primary"
                    onClick={onNext}
                    loading={isStoreImport && isSubmitting}
                >
                    {isStoreImport
                        ? `Import ${rowCount} Store Review${rowCount !== 1 ? "s" : ""}`
                        : "Next: Select Identifier"}
                </Button>
            </InlineStack>
        </BlockStack>
    );
}

ImportMappingStep.propTypes = {
    headerOptions: PropTypes.arrayOf(PropTypes.object).isRequired,
    columnMap: PropTypes.object.isRequired,
    mappingError: PropTypes.string.isRequired,
    result: PropTypes.object,
    isStoreImport: PropTypes.bool.isRequired,
    rowCount: PropTypes.number.isRequired,
    isSubmitting: PropTypes.bool.isRequired,
    onChange: PropTypes.func.isRequired,
    onBack: PropTypes.func.isRequired,
    onNext: PropTypes.func.isRequired,
};

