import RequestDetailTimeline from "@/components/settings/email/RequestDetailTimeline";
import {
  REQUEST_STATUS_BADGE_TONES,
  REQUEST_STATUS_LABELS,
} from "@/utils/constants/emails";
import { formatDateTime } from "@/utils/helpers/date";
import { canShowResend } from "@/utils/helpers/requestHistory";
import {
  Badge,
  BlockStack,
  Box,
  InlineStack,
  Modal,
  Text,
} from "@shopify/polaris";
import PropTypes from "prop-types";

function InfoRow({ label, children }) {
  return (
    <InlineStack align="space-between" gap="400" wrap={false}>
      <Text variant="bodySm" tone="subdued">{label}</Text>
      <Text variant="bodySm" alignment="end">{children}</Text>
    </InlineStack>
  );
}

InfoRow.propTypes = {
  label: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default function RequestDetailModal({
  row,
  onClose,
  onResend,
  resendingId,
  isResendSubmitting,
}) {
  if (!row) {
    return <Modal open={false} onClose={onClose} title="" />;
  }

  const showResend = canShowResend(row);
  const hasQueueInfo = row.queueStatus || row.queueError || (row.queueAttempts ?? 0) > 0;

  return (
    <Modal
      open
      onClose={onClose}
      title="Request Details"
      size="large"
      primaryAction={showResend ? {
        content: "Resend",
        onAction: onResend,
        loading: resendingId === row.id && isResendSubmitting,
      } : undefined}
      secondaryActions={[{ content: "Close", onAction: onClose }]}
    >
      <Modal.Section>
        <InlineStack gap="600" align="start" wrap>
          <BlockStack gap="200" inlineSize="100%">
            <Text variant="headingSm" fontWeight="semibold">Customer & Order</Text>
            <InfoRow label="Customer">{row.customerName || "-"}</InfoRow>
            <InfoRow label="Email">{row.customerEmail || "-"}</InfoRow>
            <InfoRow label="Order">{row.orderName || row.orderId || "-"}</InfoRow>
            <InfoRow label="Product">{row.productTitle || "-"}</InfoRow>
          </BlockStack>
        </InlineStack>
      </Modal.Section>

      <Modal.Section>
        <BlockStack gap="200">
          <Text variant="headingSm" fontWeight="semibold">Request Info</Text>
          <InfoRow label="Status">
            <Badge tone={REQUEST_STATUS_BADGE_TONES[row.status] || "subdued"}>
              {REQUEST_STATUS_LABELS[row.status] || row.status}
            </Badge>
          </InfoRow>
          <InfoRow label="Resend count">{row.resendCount ?? 0}</InfoRow>
          <InfoRow label="Created">{formatDateTime(row.createdAt) || "-"}</InfoRow>
          <InfoRow label="Expires">{row.expiresAt ? formatDateTime(row.expiresAt) : "-"}</InfoRow>
        </BlockStack>
      </Modal.Section>

      <Modal.Section>
        <BlockStack gap="300">
          <Text variant="headingSm" fontWeight="semibold">Status Timeline</Text>
          <RequestDetailTimeline row={row} />
        </BlockStack>
      </Modal.Section>

      {hasQueueInfo && (
        <Modal.Section>
          <BlockStack gap="200">
            <Text variant="headingSm" fontWeight="semibold">Queue Info</Text>
            {row.queueStatus && (
              <InfoRow label="Queue status">{row.queueStatus}</InfoRow>
            )}
            <InfoRow label="Send attempts">{row.queueAttempts ?? 0}</InfoRow>
            {row.queueError && (
              <Box paddingBlockStart="200">
                <Text variant="bodySm" tone="critical">{row.queueError}</Text>
              </Box>
            )}
          </BlockStack>
        </Modal.Section>
      )}
    </Modal>
  );
}

RequestDetailModal.propTypes = {
  row: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  onResend: PropTypes.func.isRequired,
  resendingId: PropTypes.string,
  isResendSubmitting: PropTypes.bool.isRequired,
};
