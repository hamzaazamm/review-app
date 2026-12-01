import { APP_PATHS } from "@/utils/constants/paths";
import { BlockStack, Box, Button, Card, Divider, InlineStack, Text } from "@shopify/polaris";
import { AlertCircleIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

function AttentionRow({ label, description, actionLabel, onAction, loading }) {
  return (
    <InlineStack align="space-between" blockAlign="center" gap="300" wrap={false}>
      <InlineStack gap="200" blockAlign="center" wrap={false}>
        <AlertCircleIcon style={{ width: 16, height: 16, color: "var(--p-color-icon-caution)", flexShrink: 0 }} />
        <BlockStack gap="0">
          <Text variant="bodySm" fontWeight="semibold">{label}</Text>
          <Text variant="bodySm" tone="subdued">{description}</Text>
        </BlockStack>
      </InlineStack>
      <Button size="slim" onClick={onAction} loading={loading}>{actionLabel}</Button>
    </InlineStack>
  );
}

AttentionRow.propTypes = {
  label: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  actionLabel: PropTypes.string.isRequired,
  onAction: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};

export default function NeedsAttentionCard({ pendingCount, smtpConfigured, onNavigate, isNavigatingTo }) {
  const items = [];

  if (pendingCount > 0) {
    items.push({
      key: "pending",
      label: `${pendingCount} review${pendingCount !== 1 ? "s" : ""} awaiting moderation`,
      description: "Approve, reject, or archive pending reviews.",
      actionLabel: "Review now",
      path: `${APP_PATHS.reviews}?status=pending`,
    });
  }

  if (!smtpConfigured) {
    items.push({
      key: "smtp",
      label: "Email (SMTP) not configured",
      description: "Required to send review requests and coupon emails.",
      actionLabel: "Set up SMTP",
      path: APP_PATHS.settingsEmails,
    });
  }

  if (items.length === 0) return null;

  return (
    <Card padding="0">
      <Box paddingBlockStart="300" paddingBlockEnd="200" paddingInline="400">
        <Text variant="headingSm" tone="caution" as="h3">Needs attention</Text>
      </Box>
      <Divider />
      <Box>
        {items.map((item, i) => (
          <Box key={item.key}>
            <Box padding="400">
              <AttentionRow
                label={item.label}
                description={item.description}
                actionLabel={item.actionLabel}
                onAction={() => onNavigate(item.path)}
                loading={isNavigatingTo(item.path)}
              />
            </Box>
            {i < items.length - 1 && <Divider />}
          </Box>
        ))}
      </Box>
    </Card>
  );
}

NeedsAttentionCard.propTypes = {
  pendingCount: PropTypes.number.isRequired,
  smtpConfigured: PropTypes.bool.isRequired,
  onNavigate: PropTypes.func.isRequired,
  isNavigatingTo: PropTypes.func.isRequired,
};
