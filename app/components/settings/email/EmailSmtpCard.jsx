import { ENCRYPTION_OPTIONS, PORT_OPTIONS } from "@/utils/constants/emails";
import {
  Badge,
  Banner,
  BlockStack,
  Box,
  Button,
  Card,
  Divider,
  InlineGrid,
  InlineStack,
  Select,
  Text,
  TextField,
} from "@shopify/polaris";
import PropTypes from "prop-types";

const SMTP_STATE_SHAPE = PropTypes.shape({
  smtpHost: PropTypes.string.isRequired,
  smtpPort: PropTypes.string.isRequired,
  smtpEncryption: PropTypes.string.isRequired,
  smtpUser: PropTypes.string.isRequired,
  smtpPass: PropTypes.string.isRequired,
  smtpFromEmail: PropTypes.string.isRequired,
  smtpFromName: PropTypes.string.isRequired,
  testEmail: PropTypes.string.isRequired,
});

const SMTP_SETTERS_SHAPE = PropTypes.shape({
  setSmtpHost: PropTypes.func.isRequired,
  setSmtpPort: PropTypes.func.isRequired,
  setSmtpEncryption: PropTypes.func.isRequired,
  setSmtpUser: PropTypes.func.isRequired,
  setSmtpPass: PropTypes.func.isRequired,
  setSmtpFromEmail: PropTypes.func.isRequired,
  setSmtpFromName: PropTypes.func.isRequired,
  setTestEmail: PropTypes.func.isRequired,
});

EmailSmtpCard.propTypes = {
  state: SMTP_STATE_SHAPE.isRequired,
  setters: SMTP_SETTERS_SHAPE.isRequired,
  status: PropTypes.shape({
    configured: PropTypes.bool,
    badgeTone: PropTypes.string,
    badgeLabel: PropTypes.string,
    lastError: PropTypes.string,
    savedOk: PropTypes.bool,
    savedFail: PropTypes.bool,
    verifyError: PropTypes.string,
  }).isRequired,
  testResult: PropTypes.shape({
    intent: PropTypes.string,
    success: PropTypes.bool,
    error: PropTypes.string,
  }),
  isSubmitting: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onVerify: PropTypes.func.isRequired,
  onSendTest: PropTypes.func.isRequired,
};

export default function EmailSmtpCard({
  state,
  setters,
  status,
  testResult,
  isSubmitting,
  onSave,
  onVerify,
  onSendTest,
}) {
  return (
    <Card padding="0">
      {/* Header */}
      <Box padding="400">
        <InlineStack align="space-between" blockAlign="center">
          <BlockStack gap="050">
            <Text variant="headingMd" fontWeight="semibold">SMTP Configuration</Text>
            <Text variant="bodySm" tone="subdued">
              Configure your outgoing mail server. Gmail, SendGrid, Mailgun, and any standard SMTP provider work.
            </Text>
          </BlockStack>
          <Badge tone={status.badgeTone ?? "attention"}>{status.badgeLabel ?? "Not configured"}</Badge>
        </InlineStack>
      </Box>

      <Divider />

      {/* Connection fields */}
      <Box padding="400">
        <BlockStack gap="400">
          {status.lastError && !status.savedOk && (
            <Banner tone="warning">
              Last verification error: {status.lastError}
            </Banner>
          )}
          {status.savedOk && <Banner tone="success">SMTP settings saved and verified.</Banner>}
          {status.savedFail && (
            <Banner tone="warning">
              Settings saved, but connection verification failed: {status.verifyError}
            </Banner>
          )}

          <InlineGrid columns={{ xs: 1, sm: "1fr 160px" }} gap="300">
            <TextField
              label="SMTP Host"
              value={state.smtpHost}
              onChange={setters.setSmtpHost}
              placeholder="smtp.gmail.com"
              autoComplete="off"
              helpText="Your mail provider's outgoing server address."
            />
            <Select
              label="Port"
              options={PORT_OPTIONS}
              value={state.smtpPort}
              onChange={setters.setSmtpPort}
            />
          </InlineGrid>

          <Select
            label="Encryption"
            options={ENCRYPTION_OPTIONS}
            value={state.smtpEncryption}
            onChange={setters.setSmtpEncryption}
            helpText="STARTTLS (port 587) is recommended. SSL (port 465) opens an encrypted connection from the start."
          />

          <InlineGrid columns={{ xs: 1, sm: 2 }} gap="300">
            <TextField
              label="Username"
              value={state.smtpUser}
              onChange={setters.setSmtpUser}
              placeholder="you@gmail.com"
              autoComplete="off"
              helpText="Usually your email address."
            />
            <TextField
              label="Password"
              type="password"
              value={state.smtpPass}
              onChange={setters.setSmtpPass}
              placeholder={status.configured ? "Leave blank to keep existing" : "Enter password"}
              autoComplete="new-password"
              helpText={
                status.configured
                  ? "Stored encrypted. Leave blank to keep current password."
                  : "Use an App Password for Gmail — not your account password."
              }
            />
          </InlineGrid>

          <InlineGrid columns={{ xs: 1, sm: 2 }} gap="300">
            <TextField
              label="From Email"
              value={state.smtpFromEmail}
              onChange={setters.setSmtpFromEmail}
              placeholder="reviews@yourstore.com"
              autoComplete="off"
              helpText="Customers will see this as the sender address."
            />
            <TextField
              label="From Name"
              value={state.smtpFromName}
              onChange={setters.setSmtpFromName}
              placeholder="Your Store"
              autoComplete="off"
              helpText="Appears as the sender name in the inbox."
            />
          </InlineGrid>
        </BlockStack>
      </Box>

      <Divider />

      {/* Save & verify */}
      <Box padding="400">
        <InlineStack align="end" gap="300">
          <Button
            onClick={onVerify}
            loading={isSubmitting("verify_smtp")}
            disabled={!status.configured}
          >
            Test Connection
          </Button>
          <Button variant="primary" onClick={onSave} loading={isSubmitting("save_smtp")}>
            Save SMTP Settings
          </Button>
        </InlineStack>
      </Box>

      <Divider />

      {/* Send test email */}
      <Box padding="400">
        <BlockStack gap="300">
          <BlockStack gap="050">
            <Text variant="headingSm" fontWeight="semibold">Send a Test Email</Text>
            <Text variant="bodySm" tone="subdued">
              Verify delivery by sending a sample email to any address.
            </Text>
          </BlockStack>
          <InlineStack gap="300" blockAlign="end" wrap>
            <Box minWidth="280px" flexGrow="1">
              <TextField
                label="Recipient address"
                value={state.testEmail}
                onChange={setters.setTestEmail}
                placeholder="test@example.com"
                autoComplete="off"
              />
            </Box>
            <Button
              onClick={onSendTest}
              loading={isSubmitting("test_email")}
              disabled={!state.testEmail || !status.configured}
            >
              Send Test
            </Button>
          </InlineStack>
          {testResult?.intent === "test_email" && testResult?.success && (
            <Banner tone="success">Test email sent! Check your inbox.</Banner>
          )}
          {testResult?.intent === "test_email" && testResult?.error && (
            <Banner tone="critical">{testResult.error}</Banner>
          )}
        </BlockStack>
      </Box>
    </Card>
  );
}
