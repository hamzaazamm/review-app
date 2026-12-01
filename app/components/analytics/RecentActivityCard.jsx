import AnalyticsCard from "./AnalyticsCard";
import { TREND_CONFIG } from "@/utils/constants/analytics";
import { Badge, BlockStack, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function RecentActivityCard({ recentActivity }) {
  const { current, previous, delta, currentLabel, previousLabel, showTrend } = recentActivity;
  const trend = delta > 0 ? "up" : delta < 0 ? "down" : "flat";
  const { tone, label } = TREND_CONFIG[trend];

  return (
    <AnalyticsCard title="Recent Activity">
      <BlockStack gap="400">
        <InlineStack gap="600" wrap={false}>
          <BlockStack gap="100">
            <Text variant="headingXl" fontWeight="bold">
              {current.toLocaleString()}
            </Text>
            <Text variant="bodySm" tone="subdued">
              {currentLabel}
            </Text>
          </BlockStack>
          <BlockStack gap="100">
            <Text variant="headingXl" fontWeight="bold" tone="subdued">
              {previous.toLocaleString()}
            </Text>
            <Text variant="bodySm" tone="subdued">
              {previousLabel}
            </Text>
          </BlockStack>
        </InlineStack>
        {showTrend && (
          <InlineStack gap="200" blockAlign="center">
            <Badge tone={tone}>{label}: {Math.abs(delta).toLocaleString()} vs prior period</Badge>
          </InlineStack>
        )}
      </BlockStack>
    </AnalyticsCard>
  );
}

RecentActivityCard.propTypes = {
  recentActivity: PropTypes.shape({
    current: PropTypes.number.isRequired,
    previous: PropTypes.number.isRequired,
    delta: PropTypes.number.isRequired,
    currentLabel: PropTypes.string,
    previousLabel: PropTypes.string,
    showTrend: PropTypes.bool,
  }).isRequired,
};
