import StatusToggle from "@/components/common/StatusToggle";
import { Badge, BlockStack, Box, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function SettingRow({ label, description, note, checked, onChange, loading, disabled }) {
  return (
    <Box padding="400">
      <InlineStack align="space-between" blockAlign="center" gap="400">
        <BlockStack gap="100">
          <InlineStack gap="200" blockAlign="center">
            <Text fontWeight="semibold" tone={disabled ? "subdued" : undefined}>{label}</Text>
            {note && <Badge tone="info">{note}</Badge>}
          </InlineStack>
          <Text tone="subdued" variant="bodySm">{description}</Text>
        </BlockStack>
        <StatusToggle checked={checked} onChange={onChange} loading={loading} disabled={disabled} />
      </InlineStack>
    </Box>
  );
}

SettingRow.propTypes = {
  label: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  checked: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  note: PropTypes.string,
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
};
