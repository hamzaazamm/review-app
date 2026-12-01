import OverviewRow from "@/components/settings/general/OverviewRow";
import { Badge, BlockStack, Box, Card, Divider, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function SeoStatsCard({ publishedReviewCount, syncedProductCount }) {
  return (
    <Card padding="0">
      <Box paddingBlockStart="400" paddingBlockEnd="300" paddingInline="400">
        <Text variant="headingMd" fontWeight="semibold">Sync status</Text>
      </Box>
      <Divider />
      <Box padding="400">
        <BlockStack gap="300">
          <OverviewRow label="Rich Snippets">
            <Badge tone="success">Active</Badge>
          </OverviewRow>
          <OverviewRow label="Reviews indexed">
            <Text variant="bodySm" fontWeight="semibold">{publishedReviewCount}</Text>
          </OverviewRow>
          <OverviewRow label="Products synced">
            <Text variant="bodySm" fontWeight="semibold">{syncedProductCount}</Text>
          </OverviewRow>
        </BlockStack>
      </Box>
    </Card>
  );
}

SeoStatsCard.propTypes = {
  publishedReviewCount: PropTypes.number.isRequired,
  syncedProductCount: PropTypes.number.isRequired,
};
