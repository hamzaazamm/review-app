import AnalyticsCard from "./AnalyticsCard";
import BrandedProgressBar from "./BrandedProgressBar";
import { BlockStack, Box, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

function pct(part, total) {
  if (!total) return 0;
  return Math.round((part / total) * 100);
}

const STAGES = [
  { key: "sent", label: "Sent" },
  { key: "viewed", label: "Opened" },
  { key: "clicked", label: "Clicked" },
  { key: "reviewed", label: "Reviewed" },
];

const RATE_ROWS = [
  { label: "Open rate", numeratorKey: "viewed", desc: "of sent emails were opened" },
  { label: "Click rate", numeratorKey: "clicked", desc: "clicked through to leave a review" },
  { label: "Conversion rate", numeratorKey: "reviewed", desc: "of sent requests resulted in a review" },
];

export default function RequestFunnelCard({ requestFunnel, progressColor }) {
  const { sent } = requestFunnel;

  return (
    <AnalyticsCard title="Request Funnel">
      {sent === 0 ? (
        <Text tone="subdued" variant="bodySm">
          No review requests have been sent yet. Enable request scheduling and configure SMTP to start sending.
        </Text>
      ) : (
        <BlockStack gap="400">
          <div style={{ display: "flex", alignItems: "stretch" }}>
            {STAGES.map((stage, i) => {
              const count = requestFunnel[stage.key] ?? 0;
              const rate = pct(count, sent);
              const isFirst = i === 0;
              return (
                <div key={stage.key} style={{ display: "contents" }}>
                  {!isFirst && (
                    <div style={{ width: "1px", background: "var(--p-color-border)", flexShrink: 0 }} />
                  )}
                  <Box
                    padding="400"
                    style={{ flex: 1, textAlign: "center" }}
                  >
                    <BlockStack gap="100" inlineAlign="center">
                      <Text variant="headingLg" fontWeight="bold">{count.toLocaleString()}</Text>
                      <Text variant="bodySm" tone="subdued">{stage.label}</Text>
                      {!isFirst && (
                        <Text variant="bodySm" tone={rate >= 30 ? "success" : rate >= 10 ? "caution" : "critical"}>
                          {rate}%
                        </Text>
                      )}
                    </BlockStack>
                  </Box>
                </div>
              );
            })}
          </div>

          <BlockStack gap="300">
            {RATE_ROWS.map(({ label, numeratorKey, desc }) => {
              const rate = pct(requestFunnel[numeratorKey] ?? 0, sent);
              return (
                <BlockStack key={label} gap="100">
                  <InlineStack align="space-between">
                    <Text variant="bodySm" fontWeight="semibold">{label}</Text>
                    <Text variant="bodySm" tone="subdued">{rate}%</Text>
                  </InlineStack>
                  <BrandedProgressBar
                    progress={rate}
                    color={progressColor}
                    label={`${label} ${rate}%`}
                  />
                  <Text variant="bodySm" tone="subdued">
                    {(requestFunnel[numeratorKey] ?? 0).toLocaleString()} of {sent.toLocaleString()} {desc}
                  </Text>
                </BlockStack>
              );
            })}
          </BlockStack>
        </BlockStack>
      )}
    </AnalyticsCard>
  );
}

RequestFunnelCard.propTypes = {
  requestFunnel: PropTypes.shape({
    sent: PropTypes.number.isRequired,
    viewed: PropTypes.number.isRequired,
    clicked: PropTypes.number.isRequired,
    reviewed: PropTypes.number.isRequired,
  }).isRequired,
  progressColor: PropTypes.string.isRequired,
};
