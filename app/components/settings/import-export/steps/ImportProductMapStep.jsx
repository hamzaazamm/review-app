import { Badge, BlockStack, Box, Button, InlineGrid, InlineStack, Pagination, Select, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import { IDENTIFIER_LABELS, PRODUCT_MAP_PAGE_SIZE } from "@/utils/constants/import";

export default function ImportProductMapStep({
    uniqueProductValues,
    paginatedProductValues,
    productOptions,
    productOverrides,
    autoMatches,
    matchedCount,
    productMapPage,
    productMapTotalPages,
    identifierType,
    rowCount,
    isSubmitting,
    productFetchError,
    onChange,
    onBack,
    onImport,
    onPageChange,
}) {
    const unmatchedCount = Math.max(uniqueProductValues.length - matchedCount, 0);

    return (
        <BlockStack gap="400">
            <BlockStack gap="100">
                <Text variant="headingSm" as="h3">
                    Match products
                </Text>
                <Text variant="bodySm" tone="subdued">
                    Review product matches before importing. Unmatched product values will be skipped.
                </Text>
            </BlockStack>

            <InlineGrid columns={{ xs: 1, sm: 3 }} gap="300">
                <Box padding="300" borderWidth="025" borderColor="border" borderRadius="200">
                    <BlockStack gap="050">
                        <Text variant="headingMd" as="p">{uniqueProductValues.length}</Text>
                        <Text variant="bodySm" tone="subdued">
                            unique {IDENTIFIER_LABELS[identifierType].toLowerCase()}
                            {uniqueProductValues.length !== 1 ? "s" : ""}
                        </Text>
                    </BlockStack>
                </Box>
                <Box padding="300" borderWidth="025" borderColor="border" borderRadius="200">
                    <BlockStack gap="050">
                        <Text variant="headingMd" as="p">{matchedCount}</Text>
                        <Text variant="bodySm" tone="subdued">matched</Text>
                    </BlockStack>
                </Box>
                <Box padding="300" borderWidth="025" borderColor="border" borderRadius="200">
                    <BlockStack gap="050">
                        <InlineStack gap="150" blockAlign="center">
                            <Text variant="headingMd" as="p">{unmatchedCount}</Text>
                            {unmatchedCount > 0 && <Badge tone="attention">Will skip</Badge>}
                        </InlineStack>
                        <Text variant="bodySm" tone="subdued">unmatched</Text>
                    </BlockStack>
                </Box>
            </InlineGrid>

            {productFetchError && (
                <Text variant="bodySm" tone="critical">
                    {productFetchError}
                </Text>
            )}

            {!productFetchError && uniqueProductValues.length === 0 && (
                <Text variant="bodySm" tone="critical">
                    No product values found in the selected column. Go back and choose another column, or import as store reviews.
                </Text>
            )}

            {paginatedProductValues.map((val) => (
                <div key={val} style={{ display: "flex", gap: 16, alignItems: "center" }}>
                    <div style={{ width: 220, flexShrink: 0 }}>
                        <Text variant="bodySm">{val || "(empty)"}</Text>
                    </div>
                    <div style={{ flex: 1 }}>
                        <Select
                            label={val}
                            labelHidden
                            options={productOptions}
                            value={productOverrides[val] ?? autoMatches[val] ?? ""}
                            onChange={(v) => onChange(val, v)}
                        />
                    </div>
                </div>
            ))}

            {uniqueProductValues.length > PRODUCT_MAP_PAGE_SIZE && (
                <InlineStack align="space-between" blockAlign="center">
                    <Text variant="bodySm" tone="subdued">
                        Showing{" "}
                        {(productMapPage - 1) * PRODUCT_MAP_PAGE_SIZE + 1}-
                        {Math.min(productMapPage * PRODUCT_MAP_PAGE_SIZE, uniqueProductValues.length)}{" "}
                        of {uniqueProductValues.length}
                    </Text>
                    <Pagination
                        hasPrevious={productMapPage > 1}
                        onPrevious={() => onPageChange((page) => Math.max(1, page - 1))}
                        hasNext={productMapPage < productMapTotalPages}
                        onNext={() => onPageChange((page) => Math.min(productMapTotalPages, page + 1))}
                        label={`Page ${productMapPage} of ${productMapTotalPages}`}
                    />
                </InlineStack>
            )}

            <InlineStack gap="200">
                <Button onClick={onBack}>Back</Button>
                <Button
                    variant="primary"
                    onClick={onImport}
                    loading={isSubmitting}
                    disabled={!uniqueProductValues.length || !!productFetchError}
                >
                    Import {rowCount} Review{rowCount !== 1 ? "s" : ""}
                </Button>
            </InlineStack>
        </BlockStack>
    );
}

ImportProductMapStep.propTypes = {
    uniqueProductValues: PropTypes.arrayOf(PropTypes.string).isRequired,
    paginatedProductValues: PropTypes.arrayOf(PropTypes.string).isRequired,
    productOptions: PropTypes.arrayOf(PropTypes.object).isRequired,
    productOverrides: PropTypes.object.isRequired,
    autoMatches: PropTypes.object.isRequired,
    matchedCount: PropTypes.number.isRequired,
    productMapPage: PropTypes.number.isRequired,
    productMapTotalPages: PropTypes.number.isRequired,
    identifierType: PropTypes.string.isRequired,
    rowCount: PropTypes.number.isRequired,
    isSubmitting: PropTypes.bool.isRequired,
    productFetchError: PropTypes.string,
    onChange: PropTypes.func.isRequired,
    onBack: PropTypes.func.isRequired,
    onImport: PropTypes.func.isRequired,
    onPageChange: PropTypes.func.isRequired,
};
