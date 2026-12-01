import OverviewRow from "@/components/settings/general/OverviewRow";
import { IMMEDIATELY_VALUE, TRIGGER_LABELS } from "@/utils/constants/emails";
import { Badge, BlockStack, Card, Divider, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

function formatDelay(days, unit) {
  if (days === IMMEDIATELY_VALUE) return "Immediately";
  const n = Number(days);
  const unitLabel = unit === "hours" ? "hour" : "day";
  return `${n} ${unitLabel}${n !== 1 ? "s" : ""}`;
}

export default function SchedulingSummaryCard({ state }) {
  const {
    schedulingEnabled,
    trigger,
    delayDays,
    delayUnit,
    reminderEnabled,
    reminderDays,
    reminderUnit,
    reminder2Enabled,
    reminder2Days,
    reminder2Unit,
    reminder3Enabled,
    reminder3Days,
    reminder3Unit,
  } = state;

  return (
    <Card>
      <BlockStack gap="400">
        <Text variant="headingMd" fontWeight="semibold">Current Schedule</Text>
        <Divider />
        <BlockStack gap="300">
          <OverviewRow label="Status">
            <Badge tone={schedulingEnabled ? "success" : "attention"}>
              {schedulingEnabled ? "Enabled" : "Disabled"}
            </Badge>
          </OverviewRow>
          <OverviewRow label="Trigger">
            <Text variant="bodySm">{TRIGGER_LABELS[trigger] || trigger}</Text>
          </OverviewRow>
          <OverviewRow label="Send after">
            <Text variant="bodySm">{formatDelay(delayDays, delayUnit)}</Text>
          </OverviewRow>
          <OverviewRow label="Reminder">
            {reminderEnabled ? (
              <Text variant="bodySm">
                {formatDelay(reminderDays, reminderUnit)} after initial email
              </Text>
            ) : (
              <Text variant="bodySm" tone="subdued">Disabled</Text>
            )}
          </OverviewRow>
          {reminderEnabled && (
            <OverviewRow label="2nd reminder">
              {reminder2Enabled ? (
                <Text variant="bodySm">
                  {formatDelay(reminder2Days, reminder2Unit)} after reminder 1
                </Text>
              ) : (
                <Text variant="bodySm" tone="subdued">Disabled</Text>
              )}
            </OverviewRow>
          )}
          {reminderEnabled && reminder2Enabled && (
            <OverviewRow label="3rd reminder">
              {reminder3Enabled ? (
                <Text variant="bodySm">
                  {formatDelay(reminder3Days, reminder3Unit)} after reminder 2
                </Text>
              ) : (
                <Text variant="bodySm" tone="subdued">Disabled</Text>
              )}
            </OverviewRow>
          )}
        </BlockStack>
      </BlockStack>
    </Card>
  );
}

SchedulingSummaryCard.propTypes = {
  state: PropTypes.shape({
    schedulingEnabled: PropTypes.bool.isRequired,
    trigger: PropTypes.string.isRequired,
    delayDays: PropTypes.string.isRequired,
    delayUnit: PropTypes.string.isRequired,
    reminderEnabled: PropTypes.bool.isRequired,
    reminderDays: PropTypes.string.isRequired,
    reminderUnit: PropTypes.string.isRequired,
    reminder2Enabled: PropTypes.bool.isRequired,
    reminder2Days: PropTypes.string.isRequired,
    reminder2Unit: PropTypes.string.isRequired,
    reminder3Enabled: PropTypes.bool.isRequired,
    reminder3Days: PropTypes.string.isRequired,
    reminder3Unit: PropTypes.string.isRequired,
  }).isRequired,
};
