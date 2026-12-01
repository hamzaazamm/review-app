import SettingRow from "@/components/settings/layout/SettingRow";
import { Badge, BlockStack, Box, Card, Divider, InlineStack, Link, Text, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";
import { useCallback } from "react";

export default function AdminNotificationsCard({ form, onChange, onReset }) {
  const activeCount = [form.email1, form.email2, form.email3].filter((e) => e?.trim()).length;

  const handleEmailChange = useCallback((key) => (value) => onChange(key, value), [onChange]);

  return (
    <Card padding="0">
      <BlockStack gap="0">
        <Box paddingBlockStart="400" paddingBlockEnd="300" paddingInline="400">
          <InlineStack align="space-between" blockAlign="center">
            <Text variant="headingMd" as="h2">Admin notifications</Text>
            <Link onClick={onReset} removeUnderline>
              <Text variant="bodySm" tone="subdued">Reset to default</Text>
            </Link>
          </InlineStack>
        </Box>
        <Divider />
        <Box padding="400">
          <BlockStack gap="300">
            <InlineStack align="space-between" blockAlign="center">
              <BlockStack gap="050">
                <Text variant="bodyMd" fontWeight="semibold">Notification email addresses</Text>
                <Text variant="bodySm" tone="subdued">Alerts will be sent to all configured addresses.</Text>
              </BlockStack>
              {activeCount > 0 && (
                <Badge tone="success">{activeCount} of 3 set</Badge>
              )}
            </InlineStack>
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
                  value={form.email1}
                  onChange={handleEmailChange("email1")}
                  type="email"
                  autoComplete="email"
                />
                <TextField
                  label="Additional email (optional)"
                  value={form.email2}
                  onChange={handleEmailChange("email2")}
                  type="email"
                  autoComplete="off"
                />
                <TextField
                  label="Additional email (optional)"
                  value={form.email3}
                  onChange={handleEmailChange("email3")}
                  type="email"
                  autoComplete="off"
                />
              </BlockStack>
            </Box>
          </BlockStack>
        </Box>
        <Divider />
        <SettingRow
          label="Notify me when a new review is created"
          description="Get an email every time a customer submits a review."
          checked={form.notifNewReview}
          onChange={() => onChange("notifNewReview", !form.notifNewReview)}
        />
        <Divider />
        <SettingRow
          label="Notify me when a new question is posted"
          description="Questions are not yet available in this app."
          note="Coming soon"
          checked={false}
          disabled={true}
          onChange={() => { }}
        />
        <Divider />
        <SettingRow
          label="Send me a copy of each email sent to customers"
          description="Includes review request emails and coupon emails sent to customers."
          checked={form.notifCopyToCustomerEmail}
          onChange={() => onChange("notifCopyToCustomerEmail", !form.notifCopyToCustomerEmail)}
        />
      </BlockStack>
    </Card>
  );
}

AdminNotificationsCard.propTypes = {
  form: PropTypes.shape({
    email1: PropTypes.string.isRequired,
    email2: PropTypes.string.isRequired,
    email3: PropTypes.string.isRequired,
    notifNewReview: PropTypes.bool.isRequired,
    notifCopyToCustomerEmail: PropTypes.bool.isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};
