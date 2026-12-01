import { StarRating } from "@/components/common";
import { RATING_PROGRESS_COLORS } from "@/utils/constants/analytics";
import { BlockStack, Box, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import AnalyticsCard from "./AnalyticsCard";
import BrandedProgressBar from "./BrandedProgressBar";

const RATING_ROW_STYLE = {
  display: "grid",
  gridTemplateColumns: "96px minmax(0, 1fr) 72px",
  alignItems: "center",
  gap: "12px",
  background: "none",
  border: "none",
  padding: "4px 0",
  width: "100%",
  textAlign: "left",
};

const RATING_PROGRESS_STYLE = {
  minWidth: 0,
  width: "100%",
};

export default function RatingDistributionCard({ ratingDistribution, onDrillDown, loadingKey, starColor }) {
  const maxCount = Math.max(1, ...ratingDistribution.map((r) => r.count));
  const total = ratingDistribution.reduce((s, r) => s + r.count, 0);

  return (
    <AnalyticsCard title="Rating Distribution">
      {total === 0 ? (
        <Text tone="subdued">No reviews found in this period.</Text>
      ) : (
        <BlockStack gap="400">
          {ratingDistribution.map(({ star, count }) => {
            const barPct = Math.round((count / maxCount) * 100);
            const totalPct = total > 0 ? Math.round((count / total) * 100) : 0;
            const isLoading = loadingKey === `rating-${star}`;

            return (
              <button
                key={star}
                type="button"
                onClick={() => onDrillDown(star)}
                disabled={isLoading}
                style={{
                  ...RATING_ROW_STYLE,
                  cursor: count > 0 ? "pointer" : "default",
                  opacity: isLoading ? 0.6 : 1,
                }}
              >
                <Box>
                  <StarRating rating={star} size="small" color={starColor} />
                </Box>
                <div style={RATING_PROGRESS_STYLE}>
                  <BrandedProgressBar
                    progress={barPct}
                    color={RATING_PROGRESS_COLORS[star]}
                    label={`${star} star reviews ${totalPct}%`}
                  />
                </div>
                <InlineStack gap="100" blockAlign="center" align="end" wrap={false}>
                  <Text variant="bodyMd" fontWeight={count > 0 ? "semibold" : "regular"} tone={count > 0 ? undefined : "subdued"}>
                    {count}
                  </Text>
                  <Text variant="bodySm" tone="subdued">
                    ({totalPct}%)
                  </Text>
                </InlineStack>
              </button>
            );
          })}
        </BlockStack>
      )}
    </AnalyticsCard>
  );
}

RatingDistributionCard.propTypes = {
  ratingDistribution: PropTypes.arrayOf(
    PropTypes.shape({
      star: PropTypes.number.isRequired,
      count: PropTypes.number.isRequired,
    })
  ).isRequired,
  onDrillDown: PropTypes.func.isRequired,
  loadingKey: PropTypes.string,
  starColor: PropTypes.string,
};
