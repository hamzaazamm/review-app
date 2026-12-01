import { Modal, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export function DeleteReviewsModal({ open, count, onConfirm, onClose }) {
    const isPlural = count > 1;

    return (
        <Modal
            open={open}
            onClose={onClose}
            title={isPlural ? `Delete ${count} reviews` : "Delete review"}
            primaryAction={{ content: "Delete", onAction: onConfirm, destructive: true }}
            secondaryActions={[{ content: "Cancel", onAction: onClose }]}
        >
            <Modal.Section>
                <Text as="p">
                    {isPlural
                        ? `${count} reviews will be permanently deleted. This cannot be undone.`
                        : "This review will be permanently deleted. This cannot be undone."}
                </Text>
            </Modal.Section>
        </Modal>
    );
}

DeleteReviewsModal.propTypes = {
    open: PropTypes.bool.isRequired,
    count: PropTypes.number.isRequired,
    onConfirm: PropTypes.func.isRequired,
    onClose: PropTypes.func.isRequired,
};
