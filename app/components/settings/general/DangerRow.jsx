import { BlockStack, Box, Button, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function DangerRow({ label, description, buttonLabel, onClick, loading, disabled }) {
  return (
    <Box padding="400">
      <InlineStack align="space-between" blockAlign="center" gap="400">
        <BlockStack gap="050">
          <Text variant="bodyMd" fontWeight="medium">{label}</Text>
          <Text variant="bodySm" tone="subdued">{description}</Text>
        </BlockStack>
        <Button
          variant="primary"
          tone="critical"
          onClick={onClick}
          loading={loading}
          disabled={disabled}
        >
          {buttonLabel}
        </Button>
      </InlineStack>
    </Box>
  );
}

DangerRow.propTypes = {
  label: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  buttonLabel: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
};
