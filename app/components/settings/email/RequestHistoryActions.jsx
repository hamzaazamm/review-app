import { Button, InlineStack, Modal, Text, Tooltip } from "@shopify/polaris";
import PropTypes from "prop-types";
import { useState } from "react";

export default function RequestHistoryActions({
  smtpConfigured,
  pendingCount,
  failedCount,
  processNowLoading,
  retryFailedLoading,
  onProcessNow,
  onRetryFailed,
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleConfirm = () => {
    setConfirmOpen(false);
    onProcessNow();
  };

  return (
    <>
      <InlineStack gap="200" blockAlign="center">
        <Tooltip
          content={
            !smtpConfigured
              ? "Configure SMTP in Email Settings to send emails."
              : pendingCount === 0
                ? "No pending emails to send."
                : undefined
          }
          dismissOnMouseOut
        >
          <Button
            size="slim"
            onClick={() => setConfirmOpen(true)}
            loading={processNowLoading}
            disabled={!smtpConfigured || pendingCount === 0}
          >
            Send pending now
          </Button>
        </Tooltip>
        <Tooltip
          content={failedCount === 0 ? "No failed emails to retry." : undefined}
          dismissOnMouseOut
        >
          <Button
            size="slim"
            onClick={onRetryFailed}
            loading={retryFailedLoading}
            disabled={failedCount === 0}
          >
            Retry failed
          </Button>
        </Tooltip>
      </InlineStack>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Send pending emails"
        primaryAction={{
          content: `Send ${pendingCount} email${pendingCount === 1 ? "" : "s"} now`,
          onAction: handleConfirm,
        }}
        secondaryActions={[{ content: "Cancel", onAction: () => setConfirmOpen(false) }]}
      >
        <Modal.Section>
          <Text variant="bodySm">
            This will immediately process {pendingCount} pending review request email{pendingCount === 1 ? "" : "s"}.
            Emails scheduled for a future date will be sent right away.
          </Text>
        </Modal.Section>
      </Modal>
    </>
  );
}

RequestHistoryActions.propTypes = {
  smtpConfigured: PropTypes.bool.isRequired,
  pendingCount: PropTypes.number.isRequired,
  failedCount: PropTypes.number.isRequired,
  processNowLoading: PropTypes.bool.isRequired,
  retryFailedLoading: PropTypes.bool.isRequired,
  onProcessNow: PropTypes.func.isRequired,
  onRetryFailed: PropTypes.func.isRequired,
};
