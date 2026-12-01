import { BlockStack, Box, Button, Card, Divider, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function DataManagementCard({ reviewCount, onExport, exporting }) {
  const reviewLabel = reviewCount === 1 ? "review" : "reviews";

  return (
    <Card padding="0">
      <Box padding="400">
        <BlockStack gap="050">
          <Text variant="headingMd" fontWeight="semibold">Data management</Text>
          <Text variant="bodySm" tone="subdued">Export your store&apos;s review data.</Text>
        </BlockStack>
      </Box>
      <Divider />
      <Box padding="400">
        <InlineStack align="space-between" blockAlign="center" gap="400">
          <BlockStack gap="050">
            <Text variant="bodyMd" fontWeight="medium">Export all reviews</Text>
            <Text variant="bodySm" tone="subdued">
              Download {reviewCount > 0 ? `all ${reviewCount} ` : ""}{reviewLabel} as a CSV file.
            </Text>
          </BlockStack>
          <Button onClick={onExport} loading={exporting} disabled={reviewCount === 0}>
            Export CSV
          </Button>
        </InlineStack>
      </Box>
    </Card>
  );
}

DataManagementCard.propTypes = {
  reviewCount: PropTypes.number.isRequired,
  onExport: PropTypes.func.isRequired,
  exporting: PropTypes.bool,
};
