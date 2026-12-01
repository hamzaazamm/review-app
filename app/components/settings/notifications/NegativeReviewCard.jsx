import SettingRow from "@/components/settings/layout/SettingRow";
import { NOTIF_THRESHOLD_OPTIONS } from "@/utils/constants/notifications";
import { BlockStack, Box, Card, Divider, InlineStack, Link, Select, Text, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";
import { useCallback } from "react";

export default function NegativeReviewCard({ form, onChange, onReset }) {
  const isActive = form.notifNegativeThreshold !== "none";
  const handleEmailChange = useCallback((key) => (value) => onChange(key, value), [onChange]);

  return (
    <Card padding="0">
      <BlockStack gap="0">
        <Box paddingBlockStart="400" paddingBlockEnd="300" paddingInline="400">
          <InlineStack align="space-between" blockAlign="center">
            <Text variant="headingMd" as="h2">Negative review notifications</Text>
            <Link onClick={onReset} removeUnderline>
              <Text variant="bodySm" tone="subdued">Reset to default</Text>
            </Link>
          </InlineStack>
        </Box>
        <Divider />
        <Box padding="400">
          <Select
            label="Negative review star rating"
            options={NOTIF_THRESHOLD_OPTIONS}
            value={form.notifNegativeThreshold}
            onChange={(value) => onChange("notifNegativeThreshold", value)}
            helpText="Receive a notification when a review matches this rating threshold."
          />
        </Box>
        {isActive && (
          <>
            <Divider />
            <SettingRow
              label="Send to a different email"
              description="Route negative review alerts to a separate inbox, such as your support team."
              checked={form.notifNegativeAltEnabled}
              onChange={() => onChange("notifNegativeAltEnabled", !form.notifNegativeAltEnabled)}
            />
            {form.notifNegativeAltEnabled && (
              <>
                <Divider />
                <Box padding="400">
                  <BlockStack gap="300">
                    <BlockStack gap="050">
                      <Text variant="bodyMd" fontWeight="semibold">Negative review email addresses</Text>
                      <Text variant="bodySm" tone="subdued">Alerts will be sent to these addresses instead of the main ones.</Text>
                    </BlockStack>
                    <Box
                      background="bg-surface-secondary"
                      borderWidth="025"
                      borderColor="border"
                      borderRadius="200"
                      padding="400"
                    >
                      <BlockStack gap="300">
                        <TextField
                          label="Primary email"
                          value={form.negativeEmail1}
                          onChange={handleEmailChange("negativeEmail1")}
                          type="email"
                          autoComplete="off"
                        />
                        <TextField
                          label="Additional email (optional)"
                          value={form.negativeEmail2}
                          onChange={handleEmailChange("negativeEmail2")}
                          type="email"
                          autoComplete="off"
                        />
                        <TextField
                          label="Additional email (optional)"
                          value={form.negativeEmail3}
                          onChange={handleEmailChange("negativeEmail3")}
                          type="email"
                          autoComplete="off"
                        />
                      </BlockStack>
                    </Box>
                  </BlockStack>
                </Box>
              </>
            )}
          </>
        )}
      </BlockStack>
    </Card>
  );
}

NegativeReviewCard.propTypes = {
  form: PropTypes.shape({
    notifNegativeThreshold: PropTypes.string.isRequired,
    notifNegativeAltEnabled: PropTypes.bool.isRequired,
    negativeEmail1: PropTypes.string.isRequired,
    negativeEmail2: PropTypes.string.isRequired,
    negativeEmail3: PropTypes.string.isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};
