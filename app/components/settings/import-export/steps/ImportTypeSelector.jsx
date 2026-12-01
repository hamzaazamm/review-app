import { Badge, BlockStack, Box, Button, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import { IMPORT_TYPE } from "@/utils/constants/import";

export default function ImportTypeSelector({ onSelect }) {
    return (
        <BlockStack gap="300">
            <Text variant="bodySm" tone="subdued">
                Choose the kind of reviews you want to import.
            </Text>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                    gap: 12,
                }}
            >
                <Box
                    padding="300"
                    borderWidth="025"
                    borderColor="border"
                    borderRadius="200"
                    background="bg-surface-secondary"
                >
                    <BlockStack gap="300">
                        <BlockStack gap="100">
                            <InlineStack align="space-between" blockAlign="center">
                                <Text variant="headingSm" fontWeight="semibold">
                                    Product reviews
                                </Text>
                                <Badge tone="info">Products</Badge>
                            </InlineStack>
                            <Text variant="bodySm" tone="subdued">
                                Import reviews and connect each row to a Shopify product.
                            </Text>
                        </BlockStack>
                        <Button variant="primary" onClick={() => onSelect(IMPORT_TYPE.PRODUCT)}>
                            Import product reviews
                        </Button>
                    </BlockStack>
                </Box>

                <Box
                    padding="300"
                    borderWidth="025"
                    borderColor="border"
                    borderRadius="200"
                    background="bg-surface-secondary"
                >
                    <BlockStack gap="300">
                        <BlockStack gap="100">
                            <InlineStack align="space-between" blockAlign="center">
                                <Text variant="headingSm" fontWeight="semibold">
                                    Store reviews
                                </Text>
                                <Badge tone="success">Store</Badge>
                            </InlineStack>
                            <Text variant="bodySm" tone="subdued">
                                Import general store reviews without matching products.
                            </Text>
                        </BlockStack>
                        <Button onClick={() => onSelect(IMPORT_TYPE.STORE)}>
                            Import store reviews
                        </Button>
                    </BlockStack>
                </Box>
            </div>
        </BlockStack>
    );
}

ImportTypeSelector.propTypes = {
    onSelect: PropTypes.func.isRequired,
};
