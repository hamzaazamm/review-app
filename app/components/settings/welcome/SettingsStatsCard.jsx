import OverviewRow from "@/components/settings/general/OverviewRow";
import { PLAN_BADGE_TONES, PLAN_LABELS } from "@/utils/constants/plans";
import { Badge, BlockStack, Box, Card, Divider, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function SettingsStatsCard({
  publishedReviews,
  pendingReviews,
  planName,
  smtpConfigured,
  schedulingEnabled,
}) {
  return (
    <Card padding="0">
      <Box paddingBlockStart="400" paddingBlockEnd="300" paddingInline="400">
        <Text variant="headingMd" fontWeight="semibold">Store overview</Text>
      </Box>
      <Divider />
      <Box padding="400">
        <BlockStack gap="300">
          <OverviewRow label="Plan">
            <Badge tone={PLAN_BADGE_TONES[planName] || "new"}>
              {PLAN_LABELS[planName] || planName}
            </Badge>
          </OverviewRow>
          <OverviewRow label="Published reviews">
            <Text variant="bodySm" fontWeight="semibold">{publishedReviews}</Text>
          </OverviewRow>
          <OverviewRow label="Pending moderation">
            <Badge tone={pendingReviews > 0 ? "attention" : "success"}>
              {pendingReviews}
            </Badge>
          </OverviewRow>
          <OverviewRow label="Email (SMTP)">
            <Badge tone={smtpConfigured ? "success" : "attention"}>
              {smtpConfigured ? "Configured" : "Not set up"}
            </Badge>
          </OverviewRow>
          <OverviewRow label="Review requests">
            <Badge tone={schedulingEnabled ? "success" : "attention"}>
              {schedulingEnabled ? "Enabled" : "Disabled"}
            </Badge>
          </OverviewRow>
        </BlockStack>
      </Box>
    </Card>
  );
}

SettingsStatsCard.propTypes = {
  publishedReviews: PropTypes.number.isRequired,
  pendingReviews: PropTypes.number.isRequired,
  planName: PropTypes.string.isRequired,
  smtpConfigured: PropTypes.bool.isRequired,
  schedulingEnabled: PropTypes.bool.isRequired,
};
