import { KPI_CARDS, ANALYTICS_DRILLDOWN_KEYS } from "@/utils/constants/analytics";
import { formatAnalyticsValue } from "@/utils/helpers/analytics";
import { BlockStack, Button, Card, InlineGrid, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function AnalyticsKpiGrid({ kpi, onDrillDown, loadingKey }) {
  return (
    <InlineGrid columns={{ xs: 1, sm: 2, md: 3 }} gap="200">
      {KPI_CARDS.map(({ key, label, suffix, tone }) => {
        const resolvedTone = key === "pending" && kpi.pending === 0 ? "base" : tone;
        const isDrillable = ANALYTICS_DRILLDOWN_KEYS.has(key);
        return (
          <Card key={key} padding="400">
            <BlockStack gap="200">
              <InlineStack align="space-between" blockAlign="start">
                <Text variant="bodySm" tone="subdued">{label}</Text>
                {isDrillable && (
                  <Button
                    variant="plain"
                    size="slim"
                    loading={loadingKey === key}
                    onClick={() => onDrillDown(key)}
                  >
                    View
                  </Button>
                )}
              </InlineStack>
              <Text variant="headingXl" fontWeight="bold" tone={resolvedTone}>
                {formatAnalyticsValue(kpi[key], suffix)}
              </Text>
            </BlockStack>
          </Card>
        );
      })}
    </InlineGrid>
  );
}

AnalyticsKpiGrid.propTypes = {
  kpi: PropTypes.shape({
    total: PropTypes.number.isRequired,
    published: PropTypes.number.isRequired,
    pending: PropTypes.number.isRequired,
    averageRating: PropTypes.number.isRequired,
    responseRate: PropTypes.number.isRequired,
    verifiedPct: PropTypes.number.isRequired,
  }).isRequired,
  onDrillDown: PropTypes.func.isRequired,
  loadingKey: PropTypes.string,
};
