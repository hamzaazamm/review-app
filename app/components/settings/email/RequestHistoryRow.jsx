import {
  ACTIVITY_LABELS,
  REQUEST_STATUS_BADGE_TONES,
  REQUEST_STATUS_LABELS,
} from "@/utils/constants/emails";
import { formatDate } from "@/utils/helpers/date";
import {
  canShowResend,
  getAutoSendDetails,
  getLastActivity,
  truncateEmail,
} from "@/utils/helpers/requestHistory";
import {
  Badge,
  BlockStack,
  Button,
  IndexTable,
  InlineStack,
  Text,
  Tooltip,
} from "@shopify/polaris";
import PropTypes from "prop-types";

export default function RequestHistoryRow({ row, idx, selected, handleResend, resendingId, isResendSubmitting, onRowClick }) {
  const autoSend = getAutoSendDetails(row);
  const showResend = canShowResend(row);
  const lastActivity = getLastActivity(row);

  return (
    <IndexTable.Row id={row.id} key={row.id} position={idx} selected={selected} onClick={() => onRowClick(row)}>
      <IndexTable.Cell>
        <Text variant="bodySm" fontWeight="semibold">
          {row.orderName || row.orderId || "-"}
        </Text>
      </IndexTable.Cell>

      <IndexTable.Cell>
        <BlockStack gap="050">
          {row.customerName && (
            <Text variant="bodySm" fontWeight="semibold">{row.customerName}</Text>
          )}
          {row.customerEmail ? (
            <Tooltip content={row.customerEmail} width="wide">
              <Text variant="bodySm" tone="subdued">{truncateEmail(row.customerEmail)}</Text>
            </Tooltip>
          ) : (
            <Text variant="bodySm" tone="subdued">-</Text>
          )}
        </BlockStack>
      </IndexTable.Cell>

      <IndexTable.Cell>
        <Text variant="bodySm">{row.productTitle || "-"}</Text>
      </IndexTable.Cell>

      <IndexTable.Cell>
        <Badge tone={REQUEST_STATUS_BADGE_TONES[row.status] || "subdued"}>
          {REQUEST_STATUS_LABELS[row.status] || row.status}
        </Badge>
      </IndexTable.Cell>

      <IndexTable.Cell>
        {autoSend.detail ? (
          <Tooltip content={autoSend.detail} width="wide">
            <Text variant="bodySm" tone={autoSend.tone}>{autoSend.title}</Text>
          </Tooltip>
        ) : (
          <Text variant="bodySm" tone={autoSend.tone}>{autoSend.title}</Text>
        )}
      </IndexTable.Cell>

      <IndexTable.Cell>
        <Text variant="bodySm" tone="subdued">{formatDate(row.createdAt)}</Text>
      </IndexTable.Cell>

      <IndexTable.Cell>
        <Text variant="bodySm" tone="subdued">{lastActivity ?? "-"}</Text>
      </IndexTable.Cell>

      <IndexTable.Cell>
        <InlineStack align="end" gap="200" blockAlign="center" wrap>
          {showResend ? (
            <Button
              size="slim"
              onClick={(e) => { e.stopPropagation(); handleResend(row.id); }}
              loading={resendingId === row.id && isResendSubmitting}
              disabled={isResendSubmitting && resendingId !== row.id}
            >
              Resend
            </Button>
          ) : row.status === "reviewed" ? (
            <Text variant="bodySm" tone="subdued">{ACTIVITY_LABELS.reviewed}</Text>
          ) : row.viewedAt ? (
            <Tooltip content="Customer already opened this email. Resend is disabled to avoid spam.">
              <Text variant="bodySm" tone="subdued">{ACTIVITY_LABELS.viewed}</Text>
            </Tooltip>
          ) : row.status === "pending" ? (
            <Tooltip content="Email is scheduled and waiting to be sent. Use 'Send pending now' to process immediately.">
              <Text variant="bodySm" tone="subdued">{ACTIVITY_LABELS.pending}</Text>
            </Tooltip>
          ) : row.status === "skipped" ? (
            <Tooltip content={row.failureReason || "This request was skipped by the system."}>
              <Text variant="bodySm" tone="subdued">{ACTIVITY_LABELS.skipped}</Text>
            </Tooltip>
          ) : null}
        </InlineStack>
      </IndexTable.Cell>
    </IndexTable.Row>
  );
}

RequestHistoryRow.propTypes = {
  row: PropTypes.shape({
    id: PropTypes.string.isRequired,
    orderId: PropTypes.string,
    orderName: PropTypes.string,
    customerEmail: PropTypes.string,
    customerName: PropTypes.string,
    productTitle: PropTypes.string,
    status: PropTypes.string,
    failureReason: PropTypes.string,
    createdAt: PropTypes.string,
    sentAt: PropTypes.string,
    viewedAt: PropTypes.string,
    clickedAt: PropTypes.string,
    reviewedAt: PropTypes.string,
    scheduledAt: PropTypes.string,
    expiresAt: PropTypes.string,
    queueStatus: PropTypes.string,
    queueTrigger: PropTypes.string,
    trigger: PropTypes.string,
  }).isRequired,
  idx: PropTypes.number.isRequired,
  selected: PropTypes.bool,
  handleResend: PropTypes.func.isRequired,
  resendingId: PropTypes.string,
  isResendSubmitting: PropTypes.bool.isRequired,
  onRowClick: PropTypes.func.isRequired,
};
