import { MAX_PRODUCTS_OPTIONS, REQUEST_SCOPE_OPTIONS } from "@/utils/constants/emails";
import {
  Banner,
  BlockStack,
  Box,
  Button,
  Card,
  Checkbox,
  Divider,
  InlineStack,
  Select,
  Text,
} from "@shopify/polaris";
import PropTypes from "prop-types";

const SCOPE_STATE_SHAPE = PropTypes.shape({
  requestScope: PropTypes.string.isRequired,
  maxProducts: PropTypes.string.isRequired,
  skipReviewed: PropTypes.bool.isRequired,
});

const SCOPE_SETTERS_SHAPE = PropTypes.shape({
  setRequestScope: PropTypes.func.isRequired,
  setMaxProducts: PropTypes.func.isRequired,
  setSkipReviewed: PropTypes.func.isRequired,
});

EmailRequestScopeCard.propTypes = {
  state: SCOPE_STATE_SHAPE.isRequired,
  setters: SCOPE_SETTERS_SHAPE.isRequired,
  saved: PropTypes.bool,
  saving: PropTypes.bool,
  onSave: PropTypes.func.isRequired,
};

export default function EmailRequestScopeCard({ state, setters, saved, saving, onSave }) {
  const isOrderScope = state.requestScope === "order";

  return (
    <Card padding="0">
      {/* Header */}
      <Box padding="400">
        <BlockStack gap="050">
          <Text variant="headingMd" fontWeight="semibold">Request Scope</Text>
          <Text variant="bodySm" tone="subdued">
            Control how review request emails are grouped and which products are included.
          </Text>
        </BlockStack>
      </Box>

      <Divider />

      {/* Fields */}
      <Box padding="400">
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
              helpText="For large orders, only the first N products are included. Keeps emails focused and avoids overwhelming customers."
            />
          )}

          <Checkbox
            label="Skip products the customer has already reviewed"
            helpText="If a customer has already submitted a verified review for a product in this order, it is excluded from the email."
            checked={state.skipReviewed}
            onChange={setters.setSkipReviewed}
          />

          {saved && <Banner tone="success">Scope settings saved.</Banner>}
        </BlockStack>
      </Box>

      <Divider />

      {/* Save */}
      <Box padding="400">
        <InlineStack align="end">
          <Button variant="primary" onClick={onSave} loading={saving}>
            Save Scope Settings
          </Button>
        </InlineStack>
      </Box>
    </Card>
  );
}
