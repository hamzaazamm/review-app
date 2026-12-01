import { NOTIF_THRESHOLD_SHORT } from "@/utils/constants/notifications";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import { getActiveNotifEmails } from "@/utils/helpers/notifications";
import { Badge, BlockStack, Box, Card, Divider, InlineStack, Link, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

function RuleRow({ label, active, badge, badgeTone }) {
  return (
    <InlineStack align="space-between" blockAlign="center">
      <Text variant="bodySm" tone="subdued">{label}</Text>
      {active
        ? <Badge tone={badgeTone}>{badge}</Badge>
        : <Badge tone="new">Off</Badge>
      }
    </InlineStack>
  );
}

RuleRow.propTypes = {
  label: PropTypes.string.isRequired,
  active: PropTypes.bool.isRequired,
  badge: PropTypes.string,
  badgeTone: PropTypes.string,
};

export default function NotificationsSummary({ form }) {
  const activeEmails = getActiveNotifEmails(form.email1, form.email2, form.email3);
  const thresholdLabel = NOTIF_THRESHOLD_SHORT[form.notifNegativeThreshold] ?? null;
  const hasNegative = Boolean(thresholdLabel);

  return (
    <Card padding="0">
      <BlockStack gap="0">

        <Box paddingBlockStart="400" paddingBlockEnd="300" paddingInline="400">
          <InlineStack align="space-between" blockAlign="center">
            <Text variant="headingMd" as="h2">Current settings</Text>
            <Badge tone={activeEmails.length > 0 ? "success" : "warning"}>
              {activeEmails.length > 0
                ? `${activeEmails.length} of 3 emails`
                : "No emails set"
              }
            </Badge>
          </InlineStack>
        </Box>
        <Divider />

        <Box padding="400">
          <BlockStack gap="300">
            <Text variant="bodySm" fontWeight="semibold" tone="subdued">General</Text>
            <BlockStack gap="200">
              <RuleRow
                label="New review alert"
                active={form.notifNewReview}
                badge="On"
                badgeTone="success"
              />
              <RuleRow
                label="Customer email copy"
                active={form.notifCopyToCustomerEmail}
                badge="On"
                badgeTone="success"
              />
            </BlockStack>
          </BlockStack>
        </Box>
        <Divider />

        <Box padding="400">
          <BlockStack gap="300">
            <Text variant="bodySm" fontWeight="semibold" tone="subdued">Negative reviews</Text>
            <BlockStack gap="200">
              <RuleRow
                label="Threshold"
                active={hasNegative}
                badge={thresholdLabel}
                badgeTone="attention"
              />
              <RuleRow
                label="Separate inbox"
                active={hasNegative && form.notifNegativeAltEnabled}
                badge="On"
                badgeTone="success"
              />
            </BlockStack>
          </BlockStack>
        </Box>
        <Divider />

        <Box paddingBlock="300" paddingInline="400">
          <Link url={PUBLIC_PATHS.helpNotifications} target="_blank">
            <Text variant="bodySm" tone="subdued">Notifications guide →</Text>
          </Link>
        </Box>

      </BlockStack>
    </Card>
  );
}

NotificationsSummary.propTypes = {
  form: PropTypes.shape({
    email1: PropTypes.string.isRequired,
    email2: PropTypes.string.isRequired,
    email3: PropTypes.string.isRequired,
    notifNewReview: PropTypes.bool.isRequired,
    notifCopyToCustomerEmail: PropTypes.bool.isRequired,
    notifNegativeThreshold: PropTypes.string.isRequired,
    notifNegativeAltEnabled: PropTypes.bool.isRequired,
  }).isRequired,
};
