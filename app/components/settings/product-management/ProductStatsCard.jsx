import { StarRating } from "@/components/common";
import { BlockStack, Box, Card, Divider, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

function StatBox({ label, children }) {
  return (
    <Box background="bg-surface-secondary" borderRadius="300" padding="400" minWidth="120px">
      <BlockStack gap="200">
        <Text variant="bodySm" tone="subdued">
          {label}
        </Text>
        {children}
      </BlockStack>
    </Box>
  );
}

StatBox.propTypes = {
  label: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default function ProductStatsCard({ reviewCount, avgRating, starColor }) {
  const avg = avgRating ? parseFloat(avgRating) : null;

  return (
    <Card padding="0">
      <BlockStack gap="0">
        <Box paddingBlockStart="400" paddingInline="400">
          <Text variant="headingMd" as="h2">
            Review statistics
          </Text>
        </Box>
        <Divider />
        <Box padding="400">
          <InlineStack gap="400">
            <StatBox label="Total reviews">
              <Text variant="headingXl" fontWeight="bold">
                {reviewCount}
              </Text>
            </StatBox>
            <StatBox label="Average rating">
              <InlineStack gap="200" blockAlign="center">
                <Text variant="headingXl" fontWeight="bold">
                  {avg ? avg.toFixed(1) : "-"}
                </Text>
                {avg && (
                  <StarRating rating={Math.round(avg)} size="small" color={starColor} />
                )}
              </InlineStack>
            </StatBox>
          </InlineStack>
        </Box>
      </BlockStack>
    </Card>
  );
}

ProductStatsCard.propTypes = {
  reviewCount: PropTypes.number.isRequired,
  avgRating: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  starColor: PropTypes.string.isRequired,
};
