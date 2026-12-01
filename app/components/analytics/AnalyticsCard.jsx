import { BlockStack, Box, Card, Divider, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function AnalyticsCard({ title, children }) {
  return (
    <Card padding="0">
      <BlockStack gap="200">
        <Box paddingBlockStart="400" paddingInline="400">
          <Text variant="headingMd" fontWeight="semibold">
            {title}
          </Text>
        </Box>
        <Divider />
        <Box padding="400">{children}</Box>
      </BlockStack>
    </Card>
  );
}

AnalyticsCard.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};
