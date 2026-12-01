import { EmptyStateCard, StarRating } from "@/components/common";
import { BlockStack, Box, Divider, InlineStack, Spinner, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import AnalyticsCard from "./AnalyticsCard";

export default function TopProductsCard({ topProducts, onDrillDown, loadingKey, starColor }) {
  return (
    <AnalyticsCard title="Top Reviewed Products">
      {!topProducts.length ? (
        <EmptyStateCard
          heading="No product review data in this period"
          description="Product review analytics will appear here once customers start reviewing products."
        />
      ) : (
        <BlockStack gap="0">
          {topProducts.map(({ productId, productTitle, reviewCount, avgRating }, index) => {
            const isLoading = loadingKey === `product-${productTitle}`;
            return (
              <Box key={`${productId}-${index}`}>
                {index > 0 && <Divider />}
                <button
                  type="button"
                  onClick={() => onDrillDown(productTitle)}
                  disabled={isLoading}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    width: "100%",
                    padding: "12px 0",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    opacity: isLoading ? 0.6 : 1,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = isLoading ? "0.6" : "0.75"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
                >
                  <BlockStack gap="050">
                    <InlineStack gap="150" blockAlign="center">
                      {isLoading && <Spinner size="small" />}
                      <Text variant="bodySm" fontWeight="semibold">{productTitle}</Text>
                    </InlineStack>
                    <Text variant="bodySm" tone="subdued">
                      {reviewCount.toLocaleString()} {reviewCount === 1 ? "review" : "reviews"}
                    </Text>
                  </BlockStack>
                  <BlockStack gap="050" inlineAlign="end">
                    <StarRating rating={Math.round(avgRating * 2) / 2} size="small" color={starColor} />
                    <Text variant="bodySm" tone="subdued">{avgRating.toFixed(1)} / 5</Text>
                  </BlockStack>
                </button>
              </Box>
            );
          })}
        </BlockStack>
      )}
    </AnalyticsCard>
  );
}

TopProductsCard.propTypes = {
  topProducts: PropTypes.arrayOf(
    PropTypes.shape({
      productId: PropTypes.string.isRequired,
      productTitle: PropTypes.string.isRequired,
      reviewCount: PropTypes.number.isRequired,
      avgRating: PropTypes.number.isRequired,
    })
  ).isRequired,
  onDrillDown: PropTypes.func.isRequired,
  loadingKey: PropTypes.string,
  starColor: PropTypes.string,
};
