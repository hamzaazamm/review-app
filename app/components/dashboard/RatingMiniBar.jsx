import { BlockStack, Box, Card, Divider, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

const STAR_TONES = {
  5: "var(--p-color-text-success)",
  4: "var(--p-color-text-success)",
  3: "var(--p-color-text-caution)",
  2: "var(--p-color-text-critical)",
  1: "var(--p-color-text-critical)",
};

export default function RatingMiniBar({ ratingDistribution, starColor }) {
  const total = ratingDistribution.reduce((s, r) => s + r.count, 0);

  return (
    <Card padding="0">
      <Box paddingBlockStart="300" paddingBlockEnd="200" paddingInline="400">
        <Text variant="headingSm" as="h3">Rating breakdown</Text>
      </Box>
      <Divider />
      <Box padding="400">
        {total === 0 ? (
          <Text variant="bodySm" tone="subdued">No reviews yet.</Text>
        ) : (
          <BlockStack gap="300">
            {[...ratingDistribution].sort((a, b) => b.star - a.star).map(({ star, count }) => {
              const pct = total > 0 ? Math.round((count / total) * 100) : 0;
              return (
                <InlineStack key={star} gap="200" blockAlign="center" wrap={false}>
                  <Text variant="bodyMd" tone="subdued" as="span" style={{ minWidth: 20, textAlign: "right" }}>
                    {star}★
                  </Text>
                  <div style={{ flex: 1, height: 10, borderRadius: 3, background: "var(--p-color-bg-fill-tertiary)", overflow: "hidden" }}>
                    <div style={{
                      width: `${pct}%`,
                      height: "100%",
                      borderRadius: 3,
                      background: starColor || STAR_TONES[star],
                      transition: "width 0.3s ease",
                    }} />
                  </div>
                  <Text variant="bodyMd" tone="subdued" as="span" style={{ minWidth: 32, textAlign: "right" }}>
                    {pct}%
                  </Text>
                </InlineStack>
              );
            })}
          </BlockStack>
        )}
      </Box>
    </Card>
  );
}

RatingMiniBar.propTypes = {
  ratingDistribution: PropTypes.arrayOf(PropTypes.shape({
    star: PropTypes.number.isRequired,
    count: PropTypes.number.isRequired,
  })).isRequired,
  starColor: PropTypes.string,
};
