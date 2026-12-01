import OverviewRow from "@/components/settings/general/OverviewRow";
import { Badge, BlockStack, Box, Card, Divider, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function CouponSummaryCard({ form, totalIssued }) {
  return (
    <Card padding="0">
      <Box paddingBlockStart="400" paddingBlockEnd="300" paddingInline="400">
        <Text variant="headingMd" fontWeight="semibold">Current settings</Text>
      </Box>
      <Divider />
      <Box padding="400">
        <BlockStack gap="300">
          <OverviewRow label="Status">
            <Badge tone={form.couponEnabled ? "success" : "attention"}>
              {form.couponEnabled ? "Enabled" : "Disabled"}
            </Badge>
          </OverviewRow>
          <OverviewRow label="Discount">
            <Text variant="bodySm" fontWeight="semibold">
              {form.couponEnabled ? `${form.couponDiscount}% off` : "—"}
            </Text>
          </OverviewRow>
          <OverviewRow label="Code prefix">
            <Text variant="bodySm" fontWeight="semibold">
              {form.couponEnabled && form.couponPrefix ? form.couponPrefix : "—"}
            </Text>
          </OverviewRow>
          <OverviewRow label="Min order">
            <Text variant="bodySm" fontWeight="semibold">
              {form.couponEnabled && form.couponMinOrder > 0
                ? `$${form.couponMinOrder}`
                : "No minimum"}
            </Text>
          </OverviewRow>
          <OverviewRow label="Total issued">
            <Text variant="bodySm" fontWeight="semibold">{totalIssued}</Text>
          </OverviewRow>
        </BlockStack>
      </Box>
    </Card>
  );
}

CouponSummaryCard.propTypes = {
  form: PropTypes.shape({
    couponEnabled: PropTypes.bool.isRequired,
    couponDiscount: PropTypes.number.isRequired,
    couponPrefix: PropTypes.string.isRequired,
    couponMinOrder: PropTypes.number.isRequired,
  }).isRequired,
  totalIssued: PropTypes.number.isRequired,
};
