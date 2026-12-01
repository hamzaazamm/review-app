import {
  ENCRYPTION_OPTIONS,
  PORT_ENCRYPTION_MAP,
  PORT_OPTIONS,
  SMTP_PROVIDER_OPTIONS,
  SMTP_PROVIDER_TIPS,
} from "@/utils/constants/emails";
import {
  Banner,
  BlockStack,
  Box,
  Button,
  Divider,
  Icon,
  InlineGrid,
  InlineStack,
  Modal,
  Select,
  Text,
  TextField,
  Tooltip,
} from "@shopify/polaris";
import { InfoIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import { useCallback } from "react";
import InfoTooltip from "@/components/common/InfoTooltip";

EmailSmtpModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  state: PropTypes.shape({
    smtpHost: PropTypes.string.isRequired,
    smtpPort: PropTypes.string.isRequired,
    smtpEncryption: PropTypes.string.isRequired,
    smtpUser: PropTypes.string.isRequired,
    smtpPass: PropTypes.string.isRequired,
    smtpFromEmail: PropTypes.string.isRequired,
    smtpFromName: PropTypes.string.isRequired,
    testEmail: PropTypes.string.isRequired,
  }).isRequired,
  setters: PropTypes.shape({
    setSmtpHost: PropTypes.func.isRequired,
    setSmtpPort: PropTypes.func.isRequired,
    setSmtpEncryption: PropTypes.func.isRequired,
    setSmtpUser: PropTypes.func.isRequired,
    setSmtpPass: PropTypes.func.isRequired,
    setSmtpFromEmail: PropTypes.func.isRequired,
    setSmtpFromName: PropTypes.func.isRequired,
    setTestEmail: PropTypes.func.isRequired,
  }).isRequired,
  status: PropTypes.shape({
    configured: PropTypes.bool,
    savedOk: PropTypes.bool,
    savedFail: PropTypes.bool,
    verifyError: PropTypes.string,
    lastError: PropTypes.string,
  }).isRequired,
  testResult: PropTypes.shape({
    intent: PropTypes.string,
    success: PropTypes.bool,
    error: PropTypes.string,
  }),
  selectedProvider: PropTypes.string.isRequired,
  onProviderChange: PropTypes.func.isRequired,
  isSubmitting: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onVerify: PropTypes.func.isRequired,
  onSendTest: PropTypes.func.isRequired,
};

export default function EmailSmtpModal({
  open,
  onClose,
  state,
  setters,
  status,
  testResult,
  selectedProvider,
  onProviderChange,
  isSubmitting,
  onSave,
  onVerify,
  onSendTest,
}) {
  const isPreset = selectedProvider !== "custom";
  const providerTip = SMTP_PROVIDER_TIPS[selectedProvider];
  // Auto-sync encryption when port changes
  const handlePortChange = useCallback((port) => {
    setters.setSmtpPort(port);
    const encryption = PORT_ENCRYPTION_MAP[port];
    if (encryption) setters.setSmtpEncryption(encryption);
  }, [setters]);

  const canTest =
    !!state.smtpHost.trim() &&
    !!state.smtpUser.trim() &&
    (!!state.smtpPass.trim() || !!status.configured);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Mail Server Setup"
      size="large"
      primaryAction={{
        content: "Save Settings",
        onAction: onSave,
        loading: isSubmitting("save_smtp"),
      }}
      secondaryActions={[{ content: "Cancel", onAction: onClose }]}
    >
      <Modal.Section>
        <BlockStack gap="400">
          {status.lastError && !status.savedOk && (
            <Banner tone="warning">
              Last verification error: {status.lastError}
            </Banner>
          )}
          {status.savedOk && <Banner tone="success">Mail server saved and verified successfully.</Banner>}
          {status.savedFail && (
            <Banner tone="warning">
              Settings saved, but the connection check failed: {status.verifyError}
            </Banner>
          )}

          {/* Provider selector */}
          <Select
            label="Email provider"
            options={SMTP_PROVIDER_OPTIONS}
            value={selectedProvider}
            onChange={onProviderChange}
            helpText="Select your provider to auto-fill server settings, or choose Custom to enter them manually."
          />

          {/* Server address — preset summary or editable fields */}
          {isPreset ? (
            <Box background="bg-surface-secondary" borderRadius="200" padding="300">
              <InlineStack align="space-between" blockAlign="center" gap="300">
                <BlockStack gap="050">
                  <Text variant="bodySm" fontWeight="semibold">{state.smtpHost}</Text>
                  <Text variant="bodySm" tone="subdued">Port {state.smtpPort} · {state.smtpEncryption}</Text>
                </BlockStack>
                <Button variant="plain" onClick={() => onProviderChange("custom")}>
                  Use custom settings
                </Button>
              </InlineStack>
            </Box>
          ) : (
            <BlockStack gap="400">
              <InlineGrid columns={{ xs: 1, sm: "1fr 180px" }} gap="300">
                <TextField
                  label="Mail server address"
                  requiredIndicator
                  value={state.smtpHost}
                  onChange={setters.setSmtpHost}
                  placeholder="smtp.gmail.com"
                  autoComplete="off"
                  helpText="Outgoing server address from your email provider."
                />
                <Select
                  label="Port"
                  options={PORT_OPTIONS}
                  value={state.smtpPort}
                  onChange={handlePortChange}
                  helpText="587 is standard for most providers."
                />
              </InlineGrid>
              <Select
                label={
                  <InlineStack gap="100" blockAlign="center">
                    <span>Security</span>
                    <InfoTooltip content="STARTTLS starts unencrypted and upgrades to TLS (port 587). SSL/TLS opens an encrypted connection from the start (port 465). Use STARTTLS unless your provider requires SSL." />
                  </InlineStack>
                }
                options={ENCRYPTION_OPTIONS}
                value={state.smtpEncryption}
                onChange={setters.setSmtpEncryption}
                helpText="Auto-selected when you change the port above."
              />
            </BlockStack>
          )}

          {/* Login credentials */}
          <InlineGrid columns={{ xs: 1, sm: 2 }} gap="300">
            <TextField
              label="Login username"
              requiredIndicator
              value={state.smtpUser}
              onChange={setters.setSmtpUser}
              placeholder="you@gmail.com"
              autoComplete="off"
              helpText="Usually your full email address."
            />
            <TextField
              label={
                <InlineStack gap="100" blockAlign="center">
                  <span>Password</span>
                  <InfoTooltip content="Your password is stored encrypted and never exposed. For Gmail, generate an App Password under Google Account → Security → 2-Step Verification → App Passwords." />
                </InlineStack>
              }
              type="password"
              value={state.smtpPass}
              onChange={setters.setSmtpPass}
              placeholder={status.configured ? "Leave blank to keep existing" : "Enter password"}
              autoComplete="new-password"
              helpText={
                status.configured
                  ? "Stored encrypted. Leave blank to keep current password."
                  : "For Gmail, use an App Password — not your regular account password."
              }
            />
          </InlineGrid>

          {/* Contextual provider tip */}
          {providerTip && (
            <Box background="bg-surface-secondary" borderRadius="200" padding="300">
              <InlineStack gap="200" blockAlign="start">
                <span style={{ marginTop: 2 }}>
                  <Icon source={InfoIcon} tone="subdued" />
                </span>
                <Text variant="bodySm" tone="subdued">{providerTip}</Text>
              </InlineStack>
            </Box>
          )}

          {/* Sender identity */}
          <InlineGrid columns={{ xs: 1, sm: 2 }} gap="300">
            <TextField
              label="Sender email"
              value={state.smtpFromEmail}
              onChange={setters.setSmtpFromEmail}
              placeholder="reviews@yourstore.com"
              autoComplete="off"
              helpText="The reply-to address customers will see."
            />
            <TextField
              label="Sender name"
              value={state.smtpFromName}
              onChange={setters.setSmtpFromName}
              placeholder="Your Store"
              autoComplete="off"
              helpText="Shown as the sender name in the inbox."
            />
          </InlineGrid>

          {/* Test connection inline */}
          <Divider />
          <InlineStack align="space-between" blockAlign="center">
            <Text variant="bodySm" tone="subdued">
              Save first, then test the connection to confirm delivery works.
            </Text>
            <Tooltip
              content={!canTest ? "Fill in server address, username, and password first." : undefined}
              dismissOnMouseOut
            >
              <Button
                onClick={onVerify}
                loading={isSubmitting("verify_smtp")}
                disabled={!canTest}
              >
                Test Connection
              </Button>
            </Tooltip>
          </InlineStack>
        </BlockStack>
      </Modal.Section>

      <Modal.Section>
        <BlockStack gap="300">
          <BlockStack gap="050">
            <Text variant="headingSm" fontWeight="semibold">Send a Test Email</Text>
            <Text variant="bodySm" tone="subdued">
              After saving, send a test to confirm emails arrive in your inbox correctly.
            </Text>
          </BlockStack>
          <InlineStack gap="300" blockAlign="end" wrap>
            <div style={{ minWidth: "280px", flex: 1 }}>
              <TextField
                label="Send test to"
                value={state.testEmail}
                onChange={setters.setTestEmail}
                placeholder="test@example.com"
                autoComplete="off"
              />
            </div>
            <Tooltip
              content={!status.configured ? "Save your SMTP settings first before sending a test." : undefined}
              dismissOnMouseOut
            >
              <Button
                onClick={onSendTest}
                loading={isSubmitting("test_email")}
                disabled={!state.testEmail || !status.configured}
              >
                Send Test
              </Button>
            </Tooltip>
          </InlineStack>
          {testResult?.intent === "test_email" && testResult?.success && (
            <Banner tone="success">Test email sent — check your inbox.</Banner>
          )}
          {testResult?.intent === "test_email" && testResult?.error && (
            <Banner tone="critical">{testResult.error}</Banner>
          )}
        </BlockStack>
      </Modal.Section>
    </Modal>
  );
}
