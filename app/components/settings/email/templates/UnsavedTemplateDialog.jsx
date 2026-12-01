import { BlockStack, Button, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function UnsavedTemplateDialog({ open, styles, onCancel, onConfirm }) {
  if (!open) return null;

  return (
    <div className={styles.confirmBackdrop}>
      <div className={styles.confirm} role="alertdialog" aria-modal="true" aria-label="Unsaved changes">
        <BlockStack gap="400">
          <BlockStack gap="100">
            <Text variant="headingMd" fontWeight="semibold">You have unsaved changes.</Text>
            <Text tone="subdued">Leave without saving?</Text>
          </BlockStack>
          <InlineStack align="end" gap="200">
            <Button onClick={onCancel}>Stay</Button>
            <Button tone="critical" onClick={onConfirm}>Leave</Button>
          </InlineStack>
        </BlockStack>
      </div>
    </div>
  );
}

UnsavedTemplateDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  styles: PropTypes.object.isRequired,
  onCancel: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
};
