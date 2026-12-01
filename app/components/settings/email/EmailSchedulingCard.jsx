import {
  DELAY_AMOUNT_OPTIONS,
  DELAY_UNIT_OPTIONS,
  IMMEDIATELY_VALUE,
  SEND_DELAY_OPTIONS,
  TRIGGER_OPTIONS,
} from "@/utils/constants/emails";
import {
  Badge,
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

const STATE_SHAPE = PropTypes.shape({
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
});

const SETTERS_SHAPE = PropTypes.shape({
  setSchedulingEnabled: PropTypes.func.isRequired,
  setTrigger: PropTypes.func.isRequired,
  setDelayDays: PropTypes.func.isRequired,
  setDelayUnit: PropTypes.func.isRequired,
  setReminderEnabled: PropTypes.func.isRequired,
  setReminderDays: PropTypes.func.isRequired,
  setReminderUnit: PropTypes.func.isRequired,
  setReminder2Enabled: PropTypes.func.isRequired,
  setReminder2Days: PropTypes.func.isRequired,
  setReminder2Unit: PropTypes.func.isRequired,
  setReminder3Enabled: PropTypes.func.isRequired,
  setReminder3Days: PropTypes.func.isRequired,
  setReminder3Unit: PropTypes.func.isRequired,
});

EmailSchedulingCard.propTypes = {
  state: STATE_SHAPE.isRequired,
  setters: SETTERS_SHAPE.isRequired,
  saving: PropTypes.bool.isRequired,
  isDirty: PropTypes.bool.isRequired,
  onSave: PropTypes.func.isRequired,
};

export default function EmailSchedulingCard({ state, setters, saving, isDirty, onSave }) {
  const isImmediate = state.delayDays === IMMEDIATELY_VALUE;

  return (
    <Card padding="0">
      <Box padding="400">
        <InlineStack align="space-between" blockAlign="center">
          <BlockStack gap="050">
            <Text variant="headingMd" fontWeight="semibold">Email Scheduling</Text>
            <Text variant="bodySm" tone="subdued">
              Control when review request emails are sent and whether reminders are enabled.
            </Text>
          </BlockStack>
          <Badge tone={state.schedulingEnabled ? "success" : "attention"}>
            {state.schedulingEnabled ? "Enabled" : "Disabled"}
          </Badge>
        </InlineStack>
      </Box>

      <Divider />

      <Box padding="400">
        <BlockStack gap="400">
          <Checkbox
            label="Enable automated review request emails"
            helpText="When disabled, no review request emails will be queued from order events."
            checked={state.schedulingEnabled}
            onChange={setters.setSchedulingEnabled}
          />

          <Select
            label="Send email when"
            options={TRIGGER_OPTIONS}
            value={state.trigger}
            onChange={setters.setTrigger}
            disabled={!state.schedulingEnabled}
          />

          {isImmediate ? (
            <Select
              label="Send review request after"
              options={SEND_DELAY_OPTIONS}
              value={state.delayDays}
              onChange={setters.setDelayDays}
              helpText="Email will be queued immediately after the trigger event."
              disabled={!state.schedulingEnabled}
            />
          ) : (
            <InlineStack gap="300" wrap={false} blockAlign="start">
              <div style={{ flex: 1 }}>
                <Select
                  label="Send review request after"
                  options={SEND_DELAY_OPTIONS}
                  value={state.delayDays}
                  onChange={setters.setDelayDays}
                  helpText="After the selected trigger event."
                  disabled={!state.schedulingEnabled}
                />
              </div>
              <div style={{ flex: 1 }}>
                <Select
                  label="Delay unit"
                  options={DELAY_UNIT_OPTIONS}
                  value={state.delayUnit}
                  onChange={setters.setDelayUnit}
                  disabled={!state.schedulingEnabled}
                />
              </div>
            </InlineStack>
          )}
        </BlockStack>
      </Box>

      <Divider />

      <Box padding="400">
        <BlockStack gap="400">
          <Checkbox
            label="Send a reminder if no review is received"
            checked={state.reminderEnabled}
            onChange={setters.setReminderEnabled}
            disabled={!state.schedulingEnabled}
          />

          {state.schedulingEnabled && (
            <InlineStack gap="300" wrap={false} blockAlign="start">
              <div style={{ flex: 1 }}>
                <Select
                  label="Send reminder after"
                  options={DELAY_AMOUNT_OPTIONS}
                  value={state.reminderDays}
                  onChange={setters.setReminderDays}
                  helpText="After the initial email. Skipped if all products are already reviewed."
                  disabled={!state.reminderEnabled}
                />
              </div>
              <div style={{ flex: 1 }}>
                <Select
                  label="Reminder unit"
                  options={DELAY_UNIT_OPTIONS}
                  value={state.reminderUnit}
                  onChange={setters.setReminderUnit}
                  disabled={!state.reminderEnabled}
                />
              </div>
            </InlineStack>
          )}
        </BlockStack>
      </Box>

      {state.schedulingEnabled && state.reminderEnabled && (
        <>
          <Divider />
          <Box padding="400">
            <BlockStack gap="400">
              <Checkbox
                label="Send a second reminder if still no review"
                checked={state.reminder2Enabled}
                onChange={setters.setReminder2Enabled}
                disabled={!state.schedulingEnabled}
              />

              {state.reminder2Enabled && (
                <InlineStack gap="300" wrap={false} blockAlign="start">
                  <div style={{ flex: 1 }}>
                    <Select
                      label="Send second reminder after"
                      options={DELAY_AMOUNT_OPTIONS}
                      value={state.reminder2Days}
                      onChange={setters.setReminder2Days}
                      helpText="After the first reminder."
                      disabled={!state.reminder2Enabled}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <Select
                      label="Unit"
                      options={DELAY_UNIT_OPTIONS}
                      value={state.reminder2Unit}
                      onChange={setters.setReminder2Unit}
                      disabled={!state.reminder2Enabled}
                    />
                  </div>
                </InlineStack>
              )}
            </BlockStack>
          </Box>
        </>
      )}

      {state.schedulingEnabled && state.reminderEnabled && state.reminder2Enabled && (
        <>
          <Divider />
          <Box padding="400">
            <BlockStack gap="400">
              <Checkbox
                label="Send a third (final) reminder"
                checked={state.reminder3Enabled}
                onChange={setters.setReminder3Enabled}
                disabled={!state.schedulingEnabled}
              />

              {state.reminder3Enabled && (
                <InlineStack gap="300" wrap={false} blockAlign="start">
                  <div style={{ flex: 1 }}>
                    <Select
                      label="Send third reminder after"
                      options={DELAY_AMOUNT_OPTIONS}
                      value={state.reminder3Days}
                      onChange={setters.setReminder3Days}
                      helpText="After the second reminder."
                      disabled={!state.reminder3Enabled}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <Select
                      label="Unit"
                      options={DELAY_UNIT_OPTIONS}
                      value={state.reminder3Unit}
                      onChange={setters.setReminder3Unit}
                      disabled={!state.reminder3Enabled}
                    />
                  </div>
                </InlineStack>
              )}
            </BlockStack>
          </Box>
        </>
      )}

      <Divider />

      <Box padding="400">
        <InlineStack align="end">
          <Button
            variant="primary"
            onClick={onSave}
            loading={saving}
            disabled={!isDirty}
          >
            Save Schedule
          </Button>
        </InlineStack>
      </Box>
    </Card>
  );
}
