import { BlockStack, Button, InlineStack, Select, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

const IDENTIFIER_TYPE_OPTIONS = [
    { label: "Product Handle", value: "handle" },
    { label: "Product URL", value: "url" },
    { label: "Product ID", value: "id" },
    { label: "Product SKU", value: "sku" },
];

export default function ImportProductIdentifierStep({
    headerOptions,
    columnMap,
    identifierType,
    isLoadingProducts,
    productFetchError,
    onColumnChange,
    onIdentifierChange,
    onBack,
    onNext,
}) {
    return (
        <BlockStack gap="400">
            <BlockStack gap="100">
                <Text variant="headingSm" as="h3">
                    Choose product identifier
                </Text>
                <Text variant="bodySm" tone="subdued">
                    Select the CSV column Spark should use to match each row to a Shopify product.
                </Text>
                <Text variant="bodySm" tone="subdued">
                    If these values do not match Shopify products, go back and import as store reviews instead.
                </Text>
            </BlockStack>

            <Select
                label="Product column"
                options={headerOptions}
                value={columnMap.productHandle || ""}
                onChange={onColumnChange}
            />

            <Select
                label="Identifier type"
                options={IDENTIFIER_TYPE_OPTIONS}
                value={identifierType}
                onChange={onIdentifierChange}
            />

            {productFetchError && (
                <Text variant="bodySm" tone="critical">
                    {productFetchError}
                </Text>
            )}

            <InlineStack gap="200">
                <Button onClick={onBack}>Back</Button>
                <Button
                    variant="primary"
                    disabled={!columnMap.productHandle || isLoadingProducts || !!productFetchError}
                    loading={isLoadingProducts}
                    onClick={onNext}
                >
                    Next: Map Products
                </Button>
            </InlineStack>
        </BlockStack>
    );
}

ImportProductIdentifierStep.propTypes = {
    headerOptions: PropTypes.arrayOf(PropTypes.object).isRequired,
    columnMap: PropTypes.object.isRequired,
    identifierType: PropTypes.string.isRequired,
    isLoadingProducts: PropTypes.bool.isRequired,
    productFetchError: PropTypes.string,
    onColumnChange: PropTypes.func.isRequired,
    onIdentifierChange: PropTypes.func.isRequired,
    onBack: PropTypes.func.isRequired,
    onNext: PropTypes.func.isRequired,
};
