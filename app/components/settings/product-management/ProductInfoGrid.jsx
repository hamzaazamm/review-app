import { Badge, BlockStack, Box, Card, Divider, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

function GridCell({ label, children, borderEnd, borderBottom }) {
  return (
    <Box
      padding="400"
      borderInlineEndWidth={borderEnd ? "0165" : "0"}
      borderBlockEndWidth={borderBottom ? "0165" : "0"}
      borderColor="border"
    >
      <BlockStack gap="100">
        <Text variant="bodySm" tone="subdued">
          {label}
        </Text>
        {children}
      </BlockStack>
    </Box>
  );
}

GridCell.propTypes = {
  label: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  borderEnd: PropTypes.bool,
  borderBottom: PropTypes.bool,
};

export default function ProductInfoGrid({ product }) {
  const skus = product.variants?.edges
    ?.map((e) => e.node.sku)
    .filter(Boolean)
    .join(", ");

  const tags = product.tags ?? [];
  const collections = product.collections?.edges ?? [];

  return (
    <Card padding="0">
      <BlockStack gap="0">
        <Box paddingBlock="400" paddingInline="400">
          <Text variant="headingMd" as="h2">
            Product details
          </Text>
        </Box>
        <Divider />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <GridCell label="Handle" borderEnd borderBottom>
            <Text fontFamily="mono">{product.handle || "-"}</Text>
          </GridCell>
          <GridCell label="Type" borderBottom>
            <Text>{product.productType || "-"}</Text>
          </GridCell>
          <GridCell label="Vendor" borderEnd borderBottom>
            <Text>{product.vendor || "-"}</Text>
          </GridCell>
          <GridCell label="SKU" borderBottom>
            <Text>{skus || "-"}</Text>
          </GridCell>
          <GridCell label="Tags" borderEnd>
            {tags.length > 0 ? (
              <InlineStack gap="100" wrap>
                {tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </InlineStack>
            ) : (
              <Text tone="subdued">-</Text>
            )}
          </GridCell>
          <GridCell label="Collections">
            {collections.length > 0 ? (
              <InlineStack gap="100" wrap>
                {collections.map((e) => (
                  <Badge key={e.node.title} tone="info">
                    {e.node.title}
                  </Badge>
                ))}
              </InlineStack>
            ) : (
              <Text tone="subdued">None</Text>
            )}
          </GridCell>
        </div>
      </BlockStack>
    </Card>
  );
}

ProductInfoGrid.propTypes = {
  product: PropTypes.shape({
    handle: PropTypes.string,
    productType: PropTypes.string,
    vendor: PropTypes.string,
    tags: PropTypes.arrayOf(PropTypes.string),
    variants: PropTypes.shape({
      edges: PropTypes.arrayOf(
        PropTypes.shape({ node: PropTypes.shape({ sku: PropTypes.string }) })
      ),
    }),
    collections: PropTypes.shape({
      edges: PropTypes.arrayOf(
        PropTypes.shape({ node: PropTypes.shape({ title: PropTypes.string }) })
      ),
    }),
  }).isRequired,
};
