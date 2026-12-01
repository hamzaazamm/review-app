import { REJECT_REASONS } from "@/utils/constants/reviews";
import { Banner, BlockStack, Modal, Select } from "@shopify/polaris";
import PropTypes from "prop-types";

export function RejectReasonModal({
    open,
    intent,
    selectedReason,
    reasonError,
    onReasonChange,
    onConfirm,
    onClose,
    loading = false,
}) {
    return (
        <Modal
            open={open}
            onClose={onClose}
            title={intent === "reject" ? "Reject review" : "Mark as spam"}
            primaryAction={{ content: "Confirm", onAction: onConfirm, destructive: true, loading }}
            secondaryActions={[{ content: "Cancel", onAction: onClose, disabled: loading }]}
        >
            <Modal.Section>
                <BlockStack gap="300">
                    {intent === "reject" && (
                        <Banner tone="warning">
                            This review will be hidden from your storefront.
                        </Banner>
                    )}
                    <Select
                        label="Reason"
                        options={REJECT_REASONS}
                        value={selectedReason}
                        onChange={onReasonChange}
                        placeholder="Select a reason"
                        error={reasonError}
                    />
                </BlockStack>
            </Modal.Section>
        </Modal>
    );
}

RejectReasonModal.propTypes = {
    open: PropTypes.bool.isRequired,
    intent: PropTypes.string,
    selectedReason: PropTypes.string.isRequired,
    reasonError: PropTypes.string,
    onReasonChange: PropTypes.func.isRequired,
    onConfirm: PropTypes.func.isRequired,
    onClose: PropTypes.func.isRequired,
    loading: PropTypes.bool,
};
