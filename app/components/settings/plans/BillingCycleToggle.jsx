import { Badge, Button, ButtonGroup, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export const BILLING_CYCLES = {
  MONTHLY: "monthly",
  YEARLY: "yearly",
};

export default function BillingCycleToggle({ billingCycle, onChange }) {
  return (
    <InlineStack align="center">
      <ButtonGroup variant="segmented">
        <Button
          pressed={billingCycle === BILLING_CYCLES.MONTHLY}
          onClick={() => onChange(BILLING_CYCLES.MONTHLY)}
        >
          Monthly
        </Button>
        <Button
          pressed={billingCycle === BILLING_CYCLES.YEARLY}
          onClick={() => onChange(BILLING_CYCLES.YEARLY)}
        >
          <InlineStack gap="200" blockAlign="center">
            <Text as="span">Yearly</Text>
            <Badge tone="success">Save 17%</Badge>
          </InlineStack>
        </Button>
      </ButtonGroup>
    </InlineStack>
  );
}

BillingCycleToggle.propTypes = {
  billingCycle: PropTypes.oneOf(Object.values(BILLING_CYCLES)).isRequired,
  onChange: PropTypes.func.isRequired,
};
