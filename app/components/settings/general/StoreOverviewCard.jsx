import OverviewRow from "@/components/settings/general/OverviewRow";
import { PLAN_BADGE_TONES, PLAN_LABELS } from "@/utils/constants/plans";
import { Badge, BlockStack, Box, Card, Divider, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function StoreOverviewCard({ reviewCounts, requestCount, planName, smtpConfigured, reviewsEnabled }) {
  return (
    <Card padding="0">
      <Box padding="400">
        <Text variant="headingMd" fontWeight="semibold">Store overview</Text>
      </Box>
      <Divider />
      <Box padding="400">
        <BlockStack gap="300">
          <OverviewRow label="Review system">
            <Badge tone={reviewsEnabled ? "success" : "critical"}>
              {reviewsEnabled ? "Active" : "Disabled"}
            </Badge>
          </OverviewRow>
          <OverviewRow label="Plan">
            <Badge tone={PLAN_BADGE_TONES[planName] ?? "info"}>
              {PLAN_LABELS[planName] ?? planName}
            </Badge>
          </OverviewRow>
          <OverviewRow label="SMTP">
            <Badge tone={smtpConfigured ? "success" : "new"}>
              {smtpConfigured ? "Configured" : "Not set"}
            </Badge>
          </OverviewRow>
        </BlockStack>
      </Box>
      <Divider />
      <Box padding="400">
        <BlockStack gap="300">
          <OverviewRow label="Total reviews">
            <Text variant="bodySm" fontWeight="semibold">{reviewCounts.all}</Text>
          </OverviewRow>
          <OverviewRow label="Published">
            <Text variant="bodySm" fontWeight="semibold">{reviewCounts.published}</Text>
          </OverviewRow>
          <OverviewRow label="Pending">
            <Text variant="bodySm" fontWeight="semibold">{reviewCounts.pending}</Text>
          </OverviewRow>
          <OverviewRow label="Review requests">
            <Text variant="bodySm" fontWeight="semibold">{requestCount}</Text>
          </OverviewRow>
        </BlockStack>
      </Box>
    </Card>
  );
}

StoreOverviewCard.propTypes = {
  reviewCounts: PropTypes.shape({
    all: PropTypes.number.isRequired,
    published: PropTypes.number.isRequired,
    pending: PropTypes.number.isRequired,
  }).isRequired,
  requestCount: PropTypes.number.isRequired,
  planName: PropTypes.string.isRequired,
  smtpConfigured: PropTypes.bool.isRequired,
  reviewsEnabled: PropTypes.bool.isRequired,
};
