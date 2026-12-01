import { BlockStack, Card, InlineStack, Text } from "@shopify/polaris";
import { ArrowDownIcon, ArrowUpIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

function TrendBadge({ delta, label }) {
  if (delta === 0) {
    return (
      <Text variant="bodySm" tone="subdued">{label}</Text>
    );
  }
  const isUp = delta > 0;
  return (
    <InlineStack gap="050" blockAlign="center">
      <span style={{
        display: "inline-flex",
        alignItems: "center",
        color: isUp ? "var(--p-color-text-success)" : "var(--p-color-text-caution)",
      }}>
        {isUp
          ? <ArrowUpIcon style={{ width: 14, height: 14 }} />
          : <ArrowDownIcon style={{ width: 14, height: 14 }} />
        }
      </span>
      <Text variant="bodySm" tone={isUp ? "success" : "caution"}>
        {Math.abs(delta)} {label}
      </Text>
    </InlineStack>
  );
}

TrendBadge.propTypes = {
  delta: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
};

export default function DashboardKpiCard({ label, value, suffix, tone, trend }) {
  const resolvedTone = tone === "caution" && value === 0 ? "base" : tone;

  return (
    <Card padding="400">
      <BlockStack gap="200">
        <Text variant="bodySm" fontWeight="bold">{label}</Text>
        <InlineStack gap="100" blockAlign="baseline">
          <Text variant="headingXl" fontWeight="bold" tone={resolvedTone}>
            {value ?? 0}
          </Text>
          {suffix && (
            <Text variant="bodySm" tone="subdued">{suffix}</Text>
          )}
        </InlineStack>
        {trend && (
          <TrendBadge delta={trend.delta} label={trend.label} />
        )}
      </BlockStack>
    </Card>
  );
}

DashboardKpiCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  suffix: PropTypes.string,
  tone: PropTypes.string,
  trend: PropTypes.shape({
    delta: PropTypes.number.isRequired,
    label: PropTypes.string.isRequired,
  }),
};
