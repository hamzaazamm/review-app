import { formatDateTime } from "@/utils/helpers/date";
import { CheckCircleIcon, XCircleIcon } from "@shopify/polaris-icons";
import { BlockStack, Icon, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

const PENDING_DOT_STYLE = {
  width: 20,
  height: 20,
  borderRadius: "50%",
  border: "2px solid var(--p-color-border)",
  flexShrink: 0,
  marginTop: 2,
};

const TIMELINE_STEPS = [
  { label: "Queued",   field: "createdAt"  },
  { label: "Sent",     field: "sentAt"     },
  { label: "Opened",   field: "viewedAt"   },
  { label: "Clicked",  field: "clickedAt"  },
  { label: "Reviewed", field: "reviewedAt" },
];

function buildSteps(row) {
  const steps = TIMELINE_STEPS.map((step) => ({
    label: step.label,
    timestamp: row[step.field] ?? null,
    tone: "success",
    completed: !!row[step.field],
    detail: null,
  }));

  if (row.status === "failed") {
    steps.push({ label: "Failed", timestamp: null, tone: "critical", completed: true, detail: row.failureReason || null, terminal: true });
  } else if (row.status === "expired") {
    steps.push({ label: "Expired", timestamp: row.expiresAt ?? null, tone: "critical", completed: true, detail: null, terminal: true });
  } else if (row.status === "skipped") {
    steps.push({ label: "Skipped", timestamp: null, tone: "critical", completed: true, detail: row.failureReason || null, terminal: true });
  }

  return steps;
}

export default function RequestDetailTimeline({ row }) {
  const steps = buildSteps(row);

  return (
    <BlockStack gap="300">
      {steps.map((step, idx) => (
        <InlineStack key={idx} gap="300" blockAlign="start">
          {step.terminal ? (
            <div style={{ marginTop: 2 }}>
              <Icon source={XCircleIcon} tone="critical" />
            </div>
          ) : step.completed ? (
            <div style={{ marginTop: 2 }}>
              <Icon source={CheckCircleIcon} tone="success" />
            </div>
          ) : (
            <div style={PENDING_DOT_STYLE} />
          )}
          <BlockStack gap="050">
            <Text
              variant="bodySm"
              fontWeight={step.completed ? "semibold" : "regular"}
              tone={step.terminal ? "critical" : undefined}
            >
              {step.label}
            </Text>
            {step.timestamp && (
              <Text variant="bodySm" tone="subdued">
                {formatDateTime(step.timestamp)}
              </Text>
            )}
            {step.detail && (
              <Text variant="bodySm" tone="critical">{step.detail}</Text>
            )}
          </BlockStack>
        </InlineStack>
      ))}
    </BlockStack>
  );
}

RequestDetailTimeline.propTypes = {
  row: PropTypes.object.isRequired,
};
