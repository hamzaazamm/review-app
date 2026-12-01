import OverviewRow from "@/components/settings/general/OverviewRow";
import { REQUEST_SCOPE_OPTIONS } from "@/utils/constants/emails";
import { Badge, BlockStack, Card, Divider, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function EmailSettingsSummaryCard({ smtpStatus, scopeState }) {
  const scopeLabel = REQUEST_SCOPE_OPTIONS.find((o) => o.value === scopeState.requestScope)?.label ?? scopeState.requestScope;

  return (
    <Card>
      <BlockStack gap="400">
        <Text variant="headingMd" fontWeight="semibold">Current Settings</Text>
        <Divider />
        <BlockStack gap="300">
          <OverviewRow label="SMTP">
            <Badge tone={smtpStatus.badgeTone}>{smtpStatus.badgeLabel}</Badge>
          </OverviewRow>
          <OverviewRow label="Email format">
            <Text variant="bodySm">{scopeLabel}</Text>
          </OverviewRow>
          <OverviewRow label="Max products">
            <Text variant="bodySm">{scopeState.maxProducts}</Text>
          </OverviewRow>
          <OverviewRow label="Skip reviewed">
            <Badge tone={scopeState.skipReviewed ? "success" : "subdued"}>
              {scopeState.skipReviewed ? "Yes" : "No"}
            </Badge>
          </OverviewRow>
        </BlockStack>
      </BlockStack>
    </Card>
  );
}

EmailSettingsSummaryCard.propTypes = {
  smtpStatus: PropTypes.shape({
    badgeTone: PropTypes.string.isRequired,
    badgeLabel: PropTypes.string.isRequired,
  }).isRequired,
  scopeState: PropTypes.shape({
    requestScope: PropTypes.string.isRequired,
    maxProducts: PropTypes.string.isRequired,
    skipReviewed: PropTypes.bool.isRequired,
  }).isRequired,
};
