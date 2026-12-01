import { Modal, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export function ConfirmModal({ open, title, message, onConfirm, onClose, destructive = false, loading = false }) {
    return (
        <Modal
            open={open}
            onClose={onClose}
            title={title}
            primaryAction={{ content: "Confirm", onAction: onConfirm, destructive, loading }}
            secondaryActions={[{ content: "Cancel", onAction: onClose, disabled: loading }]}
        >
            <Modal.Section>
                <Text as="p">{message}</Text>
            </Modal.Section>
        </Modal>
    );
}

ConfirmModal.propTypes = {
    open: PropTypes.bool.isRequired,
    title: PropTypes.string.isRequired,
    message: PropTypes.string,
    onConfirm: PropTypes.func.isRequired,
    onClose: PropTypes.func.isRequired,
    destructive: PropTypes.bool,
    loading: PropTypes.bool,
};
