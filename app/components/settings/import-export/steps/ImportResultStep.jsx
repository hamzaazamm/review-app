import { Badge, Banner, BlockStack, Box, Button, Divider, InlineGrid, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import { ErrorBanner } from "@/components/banners";

export default function ImportResultStep({
    result,
    importResultLabel,
    alreadyImportedCount,
    issueCount,
    onReset,
    onViewReviews,
}) {
    return (
        <BlockStack gap="400">
            {result.imported > 0 && (
                <Banner
                    title={`${result.imported} review${result.imported !== 1 ? "s" : ""} added successfully`}
                    tone="success"
                >
                    <p>{importResultLabel} have been added to your reviews list.</p>
                </Banner>
            )}

            <InlineGrid columns={{ xs: 1, sm: 3 }} gap="300">
                <Box padding="300" borderWidth="025" borderColor="border" borderRadius="200">
                    <BlockStack gap="050">
                        <Text variant="headingMd" as="p">{result.imported}</Text>
                        <Text variant="bodySm" tone="subdued">imported</Text>
                    </BlockStack>
                </Box>
                <Box padding="300" borderWidth="025" borderColor="border" borderRadius="200">
                    <BlockStack gap="050">
                        <Text variant="headingMd" as="p">{alreadyImportedCount}</Text>
                        <Text variant="bodySm" tone="subdued">already imported</Text>
                    </BlockStack>
                </Box>
                <Box padding="300" borderWidth="025" borderColor="border" borderRadius="200">
                    <BlockStack gap="050">
                        <Text variant="headingMd" as="p">{issueCount}</Text>
                        <Text variant="bodySm" tone="subdued">need review</Text>
                    </BlockStack>
                </Box>
            </InlineGrid>

            <InlineStack gap="200" blockAlign="center">
                <Badge tone="success">{result.imported} imported</Badge>
                {alreadyImportedCount > 0 && (
                    <Badge tone="info">{alreadyImportedCount} already imported</Badge>
                )}
                {issueCount > 0 && <Badge tone="attention">{issueCount} need review</Badge>}
            </InlineStack>

            <Divider />

            {issueCount > 0 && (
                <ErrorBanner
                    title={`${issueCount} row(s) had issues`}
                    message={result.errors.slice(0, 5).join(" | ")}
                />
            )}

            <InlineStack align="start" gap="200">
                <Button onClick={onReset}>Import another file</Button>
                <Button onClick={onViewReviews} variant="primary">
                    Show reviews
                </Button>
            </InlineStack>
        </BlockStack>
    );
}

ImportResultStep.propTypes = {
    result: PropTypes.object.isRequired,
    importResultLabel: PropTypes.string.isRequired,
    alreadyImportedCount: PropTypes.number.isRequired,
    issueCount: PropTypes.number.isRequired,
    onReset: PropTypes.func.isRequired,
    onViewReviews: PropTypes.func.isRequired,
};

