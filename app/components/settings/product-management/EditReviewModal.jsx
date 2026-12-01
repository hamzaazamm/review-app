import { BlockStack, Modal, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function EditReviewModal({ open, onClose, editForm, onChange, onSubmit, loading }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit review"
      primaryAction={{ content: "Save", onAction: onSubmit, loading, disabled: !editForm.comment?.trim() }}
      secondaryActions={[{ content: "Cancel", onAction: onClose }]}
    >
      <Modal.Section>
        <BlockStack gap="400">
          <TextField
            label="Title"
            value={editForm.title}
            onChange={(v) => onChange("title", v)}
            autoComplete="off"
          />
          <TextField
            label="Comment"
            value={editForm.comment}
            onChange={(v) => onChange("comment", v)}
            multiline={4}
            autoComplete="off"
          />
          <TextField
            label="Video URL"
            value={editForm.url}
            onChange={(v) => onChange("url", v)}
            autoComplete="off"
          />
          <TextField
            label="Reason"
            value={editForm.reason}
            onChange={(v) => onChange("reason", v)}
            autoComplete="off"
          />
        </BlockStack>
      </Modal.Section>
    </Modal>
  );
}

EditReviewModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  editForm: PropTypes.shape({
    title: PropTypes.string,
    comment: PropTypes.string,
    url: PropTypes.string,
    reason: PropTypes.string,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};
