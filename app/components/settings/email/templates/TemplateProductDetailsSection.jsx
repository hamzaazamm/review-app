import { BlockStack, Checkbox, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function TemplateProductDetailsSection({ settings, onUpdate }) {
  return (
    <BlockStack gap="200">
      <Text variant="headingSm" fontWeight="semibold">Product Details</Text>
      <Checkbox
        label="Show product image"
        checked={settings.showProductImage ?? true}
        onChange={(showProductImage) => onUpdate({ showProductImage })}
      />
      <Checkbox
        label="Show product variant"
        checked={settings.showProductVariant ?? true}
        onChange={(showProductVariant) => onUpdate({ showProductVariant })}
      />
      <Checkbox
        label="Show order number"
        checked={settings.showOrderNumber ?? true}
        onChange={(showOrderNumber) => onUpdate({ showOrderNumber })}
      />
    </BlockStack>
  );
}

TemplateProductDetailsSection.propTypes = {
  settings: PropTypes.shape({
    showProductImage: PropTypes.bool,
    showProductVariant: PropTypes.bool,
    showOrderNumber: PropTypes.bool,
  }).isRequired,
  onUpdate: PropTypes.func.isRequired,
};
