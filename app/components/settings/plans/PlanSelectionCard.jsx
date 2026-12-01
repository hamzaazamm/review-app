import { Badge, BlockStack, Box, Card, Divider, Icon, InlineStack, Text } from "@shopify/polaris";
import { CheckSmallIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

const POPULAR_WRAPPER_STYLE = {
  borderRadius: "var(--p-border-radius-300)",
  overflow: "hidden",
  boxShadow: "0 0 0 2px var(--p-color-border-magic), 0 8px 24px rgba(91, 36, 206, 0.12)",
};

export default function PlanSelectionCard({ plan, isCurrentPlan, isMostPopular, billingCycle }) {
  const isYearly = billingCycle === "yearly";
  const displayPrice = isYearly ? plan.annualPrice : plan.price;
  const priceUnit = isYearly ? "/year" : "/month";

  return (
    <div style={{ height: "100%", ...(isMostPopular ? POPULAR_WRAPPER_STYLE : {}) }}>
      <Card padding="0">
        {isMostPopular && (
          <div style={{ height: "4px", background: "var(--p-color-bg-fill-magic)" }} />
        )}
        <Box
          background={isMostPopular ? "bg-surface-active" : "bg-surface-secondary"}
          paddingBlock="500"
          paddingInline="500"
        >
          <BlockStack gap="100">
            <InlineStack align="space-between" blockAlign="start">
              <BlockStack gap="050">
                <Text variant="headingMd" fontWeight="bold">{plan.name}</Text>
                {plan.subtitle && (
                  <Text variant="bodySm" tone="subdued">{plan.subtitle}</Text>
                )}
              </BlockStack>
              <InlineStack gap="200">
                {isMostPopular && <Badge tone="magic">Most Popular</Badge>}
                {isCurrentPlan && <Badge tone="success">Current plan</Badge>}
              </InlineStack>
            </InlineStack>

            <Box paddingBlockStart="300">
              <InlineStack gap="200" blockAlign="center">
                <InlineStack gap="100" blockAlign="baseline">
                  <Text variant="heading2xl" fontWeight="bold">${displayPrice}</Text>
                  <Text variant="bodySm" tone="subdued">{priceUnit}</Text>
                </InlineStack>
                {isYearly && <Badge tone="success">2 months free</Badge>}
              </InlineStack>
              <Text variant="bodySm" tone={isYearly ? "subdued" : "success"}>
                {isYearly ? "Billed annually" : plan.annualSavingsLabel}
              </Text>
            </Box>
          </BlockStack>
        </Box>

        <Divider />

        <Box paddingBlock="400" paddingInline="500">
          <BlockStack gap="200">
            {plan.features.map((feature) => (
              <InlineStack key={feature} gap="200" blockAlign="center" wrap={false}>
                <span><Icon source={CheckSmallIcon} tone="magic" /></span>
                <Text variant="bodyMd">{feature}</Text>
              </InlineStack>
            ))}
          </BlockStack>
        </Box>
      </Card>
    </div>
  );
}

PlanSelectionCard.propTypes = {
  plan: PropTypes.shape({
    name: PropTypes.string.isRequired,
    subtitle: PropTypes.string,
    price: PropTypes.number.isRequired,
    annualPrice: PropTypes.number.isRequired,
    annualSavingsLabel: PropTypes.string,
    features: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  isCurrentPlan: PropTypes.bool.isRequired,
  isMostPopular: PropTypes.bool.isRequired,
  billingCycle: PropTypes.oneOf(["monthly", "yearly"]).isRequired,
};
