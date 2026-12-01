import {
  Badge,
  BlockStack,
  Box,
  InlineGrid,
  InlineStack,
  Text,
} from "@shopify/polaris";
import PropTypes from "prop-types";
import { IMPORT_TYPE } from "@/utils/constants/import";

const DESTINATIONS = [
  {
    value: IMPORT_TYPE.PRODUCT,
    title: "Product reviews",
    badge: "Product pages",
    description: "Attach reviews to Shopify products so they appear in product widgets.",
    details: "Requires a product handle, ID, URL, or SKU column.",
  },
  {
    value: IMPORT_TYPE.STORE,
    title: "Store reviews",
    badge: "No matching",
    description: "Import general store reviews without matching products.",
    details: "Best when external product data does not match Shopify.",
  },
];

export default function ImportDestinationSelector({ value, onChange }) {
  return (
    <BlockStack gap="200">
      <Text variant="headingSm" as="h3">
        Choose import destination
      </Text>
      <InlineGrid columns={{ xs: 1, sm: 2 }} gap="300">
        {DESTINATIONS.map((destination) => {
          const selected = destination.value === value;

          return (
            <button
              key={destination.value}
              type="button"
              onClick={() => onChange(destination.value)}
              aria-pressed={selected}
              style={{
                width: "100%",
                padding: 0,
                border: 0,
                background: "transparent",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <Box
                padding="300"
                borderWidth="025"
                borderColor={selected ? "border-emphasis" : "border"}
                borderRadius="300"
                background={selected ? "bg-surface-selected" : "bg-surface"}
              >
                <BlockStack gap="150">
                  <InlineStack gap="200" align="space-between" blockAlign="center">
                    <Text variant="headingSm" as="p">
                      {destination.title}
                    </Text>
                    <Badge tone={selected ? "success" : undefined}>
                      {selected ? "Selected" : destination.badge}
                    </Badge>
                  </InlineStack>
                  <Text variant="bodySm" tone="subdued">
                    {destination.description}
                  </Text>
                  <Text variant="bodySm" tone="subdued">
                    {destination.details}
                  </Text>
                </BlockStack>
              </Box>
            </button>
          );
        })}
      </InlineGrid>
    </BlockStack>
  );
}

ImportDestinationSelector.propTypes = {
  value: PropTypes.oneOf([IMPORT_TYPE.PRODUCT, IMPORT_TYPE.STORE]).isRequired,
  onChange: PropTypes.func.isRequired,
};
