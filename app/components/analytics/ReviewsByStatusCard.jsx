import { STATUS_MAP } from "@/utils/constants/dashboard";
import { STATUS_PROGRESS_COLORS } from "@/utils/constants/analytics";
import { Badge, BlockStack, Button, Divider, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import AnalyticsCard from "./AnalyticsCard";

const STATUS_ORDER = ["published", "pending", "rejected", "spam", "archived"];

const STATUS_PROGRESS_TRACK_STYLE = {
  height: "8px",
  width: "100%",
  overflow: "hidden",
  borderRadius: "999px",
};

const STATUS_PROGRESS_FILL_STYLE = {
  height: "100%",
  borderRadius: "inherit",
  transition: "width 200ms ease",
};

export default function ReviewsByStatusCard({ byStatus, total, onDrillDown, loadingKey }) {
  return (
    <AnalyticsCard title="Reviews by Status">
      {total === 0 ? (
        <Text tone="subdued">No reviews found in this period.</Text>
      ) : (
        <BlockStack gap="300">
          {STATUS_ORDER.map((key) => {
            const count = byStatus[key] ?? 0;
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;
            const { tone, label } = STATUS_MAP[key];
            const colors = STATUS_PROGRESS_COLORS[tone] ?? STATUS_PROGRESS_COLORS.success;
            const visiblePct = count > 0 ? Math.max(pct, 2) : 0;
            return (
              <BlockStack key={key} gap="200">
                <BlockStack gap="100">
                  <InlineStack align="space-between" blockAlign="center" gap="200">
                    <InlineStack gap="200" blockAlign="center">
                      <Badge tone={tone}>{label}</Badge>
                      <Button
                        variant="plain"
                        loading={loadingKey === `status-${key}`}
                        onClick={() => onDrillDown(key)}
                      >
                        View
                      </Button>
                    </InlineStack>
                    <Text variant="bodySm" tone="subdued">
                      {count.toLocaleString()} ({pct}%)
                    </Text>
                  </InlineStack>
                  <div
                    aria-label={`${label} reviews ${pct}%`}
                    aria-valuemax={100}
                    aria-valuemin={0}
                    aria-valuenow={pct}
                    role="progressbar"
                    style={{
                      ...STATUS_PROGRESS_TRACK_STYLE,
                      background: colors.track,
                    }}
                  >
                    <div
                      style={{
                        ...STATUS_PROGRESS_FILL_STYLE,
                        background: colors.fill,
                        width: `${visiblePct}%`,
                      }}
                    />
                  </div>
                </BlockStack>
                <Divider />
              </BlockStack>
            );
          })}
        </BlockStack>
      )}
    </AnalyticsCard>
  );
}

ReviewsByStatusCard.propTypes = {
  byStatus: PropTypes.shape({
    published: PropTypes.number,
    pending: PropTypes.number,
    rejected: PropTypes.number,
    spam: PropTypes.number,
    archived: PropTypes.number,
  }).isRequired,
  total: PropTypes.number.isRequired,
  onDrillDown: PropTypes.func.isRequired,
  loadingKey: PropTypes.string,
};
