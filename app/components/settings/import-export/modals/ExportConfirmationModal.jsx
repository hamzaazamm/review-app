import {
  BlockStack,
  Modal,
  Text,
  TextField,
} from "@shopify/polaris";
import { ExportIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export default function ExportConfirmationModal({
  open,
  filename,
  totalReviews,
  loading,
  onClose,
  onFilenameChange,
  onConfirm,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Confirm reviews export"
      primaryAction={{
        content: "Export CSV",
        icon: ExportIcon,
        loading,
        disabled: loading || totalReviews === 0,
        onAction: onConfirm,
      }}
      secondaryActions={[
        {
          content: "Cancel",
          disabled: loading,
          onAction: onClose,
        },
      ]}
    >
      <Modal.Section>
        <BlockStack gap="400">
          <BlockStack gap="100">
            <Text variant="bodyMd" as="p">
              You are about to export <strong>{totalReviews.toLocaleString()}</strong>{" "}
              review{totalReviews !== 1 ? "s" : ""} as a CSV file.
            </Text>
            <Text variant="bodySm" tone="subdued" as="p">
              You can rename the file before downloading it.
            </Text>
          </BlockStack>

            <TextField
              label="File name"
              value={filename}
              onChange={onFilenameChange}
              autoComplete="off"
              helpText="The CSV extension will be added automatically if needed."
            />
        </BlockStack>
      </Modal.Section>
    </Modal>
  );
}

ExportConfirmationModal.propTypes = {
  open: PropTypes.bool.isRequired,
  filename: PropTypes.string.isRequired,
  totalReviews: PropTypes.number.isRequired,
  loading: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onFilenameChange: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
};
