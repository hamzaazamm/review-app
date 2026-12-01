import { StarRating } from "@/components/common";
import { BlockStack, Box, Card, InlineStack, Text, Thumbnail } from "@shopify/polaris";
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

export default function ProductDetailHeader({ product, reviewCount, avgRating, starColor }) {
  const productId = product.id.split("/").pop();
  const avg = avgRating ? parseFloat(avgRating) : null;

  return (
    <Card padding="0">
      <Box padding="400">
        <InlineStack align="space-between" blockAlign="center" gap="400" wrap={false}>
          <InlineStack gap="400" blockAlign="center">
            <Thumbnail
              source={product.featuredImage?.url || ""}
              alt={product.title}
              size="large"
            />
            <BlockStack gap="100">
              <Text variant="headingLg" fontWeight="bold" as="h1">
                {product.title}
              </Text>
              {product.vendor && (
                <Text tone="subdued" variant="bodySm">
                  {product.vendor}
                </Text>
              )}
              <Text tone="subdued" variant="bodySm" fontFamily="mono">
                ID: {productId}
              </Text>
            </BlockStack>
          </InlineStack>
          <div style={{ width: 1, alignSelf: "stretch", background: "var(--p-color-border)" }} />
          <InlineStack gap="300" blockAlign="center">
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
        </InlineStack>
      </Box>
    </Card>
  );
}

ProductDetailHeader.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    vendor: PropTypes.string,
    featuredImage: PropTypes.shape({ url: PropTypes.string }),
  }).isRequired,
  reviewCount: PropTypes.number.isRequired,
  avgRating: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  starColor: PropTypes.string.isRequired,
};
