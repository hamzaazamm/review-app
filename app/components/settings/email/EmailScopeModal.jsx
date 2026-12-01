import { MAX_PRODUCTS_OPTIONS, REQUEST_SCOPE_OPTIONS } from "@/utils/constants/emails";
import { Banner, BlockStack, Checkbox, Modal, Select } from "@shopify/polaris";
import PropTypes from "prop-types";

EmailScopeModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  state: PropTypes.shape({
    requestScope: PropTypes.string.isRequired,
    maxProducts: PropTypes.string.isRequired,
    skipReviewed: PropTypes.bool.isRequired,
  }).isRequired,
  setters: PropTypes.shape({
    setRequestScope: PropTypes.func.isRequired,
    setMaxProducts: PropTypes.func.isRequired,
    setSkipReviewed: PropTypes.func.isRequired,
  }).isRequired,
  saved: PropTypes.bool,
  isSubmitting: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};

export default function EmailScopeModal({
  open,
  onClose,
  state,
  setters,
  saved,
  isSubmitting,
  onSave,
}) {
  const isOrderScope = state.requestScope === "order";

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Request Scope"
      primaryAction={{
        content: "Save",
        onAction: onSave,
        loading: isSubmitting("save_scope"),
      }}
      secondaryActions={[{ content: "Cancel", onAction: onClose }]}
    >
      <Modal.Section>
        <BlockStack gap="400">
          <Select
            label="Email format"
            options={REQUEST_SCOPE_OPTIONS}
            value={state.requestScope}
            onChange={setters.setRequestScope}
            helpText={
              isOrderScope
                ? "One email lists all products from the order. Customers review from a single email."
                : "A separate email is sent per product. Customers get one focused request per item."
            }
          />

          {isOrderScope && (
            <Select
              label="Max products per email"
              options={MAX_PRODUCTS_OPTIONS}
              value={state.maxProducts}
              onChange={setters.setMaxProducts}
              helpText="For large orders, only the first N products are included. Keeps emails focused."
            />
          )}

          <Checkbox
            label="Skip products the customer has already reviewed"
            helpText="If a customer already submitted a verified review for a product, it is excluded from the email."
            checked={state.skipReviewed}
            onChange={setters.setSkipReviewed}
          />

          {saved && <Banner tone="success">Scope settings saved.</Banner>}
        </BlockStack>
      </Modal.Section>
    </Modal>
  );
}
