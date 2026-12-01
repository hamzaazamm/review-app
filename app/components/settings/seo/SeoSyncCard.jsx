import { BlockStack, Box, Button, Card, Divider, InlineStack, Text } from "@shopify/polaris";
import { RefreshIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export default function SeoSyncCard({ syncing, onSync }) {
  return (
    <Card padding="0">
      <Box paddingBlockStart="400" paddingBlockEnd="200" paddingInline="400">
        <Text variant="headingMd" as="h2">Manual sync</Text>
      </Box>
      <Divider />
      <Box padding="400">
        <BlockStack gap="400">
          <Text variant="bodySm" tone="subdued">
            Force a full re-sync of all product metafields from your current published reviews.
            Use this after a bulk import or if you notice missing ratings in Google Search Console.
          </Text>
          <InlineStack>
            <Button
              icon={RefreshIcon}
              onClick={onSync}
              loading={syncing}
            >
              Sync all products now
            </Button>
          </InlineStack>
        </BlockStack>
      </Box>
    </Card>
  );
}

SeoSyncCard.propTypes = {
  syncing: PropTypes.bool.isRequired,
  onSync: PropTypes.func.isRequired,
};
