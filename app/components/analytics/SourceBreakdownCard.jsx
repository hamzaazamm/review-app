import AnalyticsCard from "./AnalyticsCard";
import { SOURCE_LABELS } from "@/utils/constants/analytics";
import { BlockStack, Button, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import BrandedProgressBar from "./BrandedProgressBar";

export default function SourceBreakdownCard({ sourceBreakdown, onDrillDown, loadingKey, progressColor }) {
  const total = Object.values(sourceBreakdown).reduce((s, v) => s + v, 0);
  const max = Math.max(1, ...Object.values(sourceBreakdown));

  return (
    <AnalyticsCard title="Review Sources">
      {total === 0 ? (
        <Text tone="subdued">No source data available in this period.</Text>
      ) : (
        <BlockStack gap="300">
          {Object.entries(SOURCE_LABELS).map(([key, label]) => {
            const count = sourceBreakdown[key] ?? 0;
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;
            const barPct = Math.round((count / max) * 100);
            return (
              <BlockStack key={key} gap="100">
                <InlineStack align="space-between" blockAlign="center" gap="200">
                  <Button
                    variant="plain"
                    loading={loadingKey === `source-${key}`}
                    onClick={() => onDrillDown(key)}
                  >
                    {label}
                  </Button>
                  <Text variant="bodySm" tone="subdued">
                    {count.toLocaleString()} ({pct}%)
                  </Text>
                </InlineStack>
                <BrandedProgressBar
                  progress={barPct}
                  color={progressColor}
                  label={`${label} ${pct}%`}
                />
              </BlockStack>
            );
          })}
        </BlockStack>
      )}
    </AnalyticsCard>
  );
}

SourceBreakdownCard.propTypes = {
  sourceBreakdown: PropTypes.shape({
    organic: PropTypes.number.isRequired,
    request: PropTypes.number.isRequired,
    email: PropTypes.number.isRequired,
    import: PropTypes.number.isRequired,
  }).isRequired,
  onDrillDown: PropTypes.func.isRequired,
  loadingKey: PropTypes.string,
  progressColor: PropTypes.string.isRequired,
};
