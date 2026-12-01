import {
  Badge,
  BlockStack,
  Box,
  Card,
  Divider,
  Icon,
  InlineStack,
  Link,
  Text,
} from "@shopify/polaris";
import { CheckCircleIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

const STEPS = [
  {
    key: "embed",
    label: "Enable the app embed",
    description: "Required for all widgets to load on your storefront.",
    linkLabel: "Enable in theme editor",
    external: true,
  },
  {
    key: "widget",
    label: "Add a widget to a page",
    description: "Install at least one review block in your theme editor.",
    linkLabel: "Go to Widgets",
  },
  {
    key: "smtp",
    label: "Configure email (SMTP)",
    description: "Required to send review requests and coupon emails.",
    linkLabel: "Go to Email Settings",
  },
  {
    key: "scheduling",
    label: "Enable review request scheduling",
    description: "Automatically email customers after their order is fulfilled.",
    linkLabel: "Go to Request Scheduling",
  },
  {
    key: "review",
    label: "Receive your first review",
    description: "Your store is ready - share a review link to get started.",
    linkLabel: "View Reviews",
  },
];

export default function SettingsSetupChecklist({ status, links, onNavigate }) {
  const completed = STEPS.filter((s) => status[s.key]).length;
  const allDone = completed === STEPS.length;

  if (allDone) return null;

  return (
    <Card padding="0">
      <Box paddingBlockStart="400" paddingBlockEnd="300" paddingInline="400">
        <InlineStack align="space-between" blockAlign="center">
          <BlockStack gap="050">
            <Text variant="headingMd" as="h2">Setup checklist</Text>
            <Text variant="bodySm" tone="subdued">
              Complete these steps to get the most out of Spark Reviews.
            </Text>
          </BlockStack>
          <Badge tone={completed > 0 ? "attention" : "new"}>
            {completed} / {STEPS.length} complete
          </Badge>
        </InlineStack>
      </Box>
      <Divider />
      <Box>
        {STEPS.map((step, i) => {
          const done = Boolean(status[step.key]);
          const url = links[step.key];
          const handleClick = step.external
            ? undefined
            : (event) => {
              event.preventDefault();
              onNavigate(url);
            };

          return (
            <Box key={step.key}>
              <Box padding="400">
                <InlineStack gap="300" blockAlign="start">
                  <Box paddingBlockStart="025">
                    {done ? (
                      <Icon source={CheckCircleIcon} tone="success" />
                    ) : (
                      <div
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: "50%",
                          border: "2px solid var(--p-color-border)",
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </Box>
                  <BlockStack gap="050">
                    <InlineStack gap="200" blockAlign="center">
                      <Text
                        variant="bodySm"
                        fontWeight="semibold"
                        tone={done ? "subdued" : undefined}
                      >
                        {step.label}
                      </Text>
                      {done && <Badge tone="success">Done</Badge>}
                    </InlineStack>
                    {!done && (
                      <BlockStack gap="100">
                        <Text variant="bodySm" tone="subdued">{step.description}</Text>
                        <Link url={url} external={step.external} onClick={handleClick}>
                          {step.linkLabel}
                        </Link>
                      </BlockStack>
                    )}
                  </BlockStack>
                </InlineStack>
              </Box>
              {i < STEPS.length - 1 && <Divider />}
            </Box>
          );
        })}
      </Box>
    </Card>
  );
}

SettingsSetupChecklist.propTypes = {
  status: PropTypes.shape({
    embed: PropTypes.bool.isRequired,
    widget: PropTypes.bool.isRequired,
    smtp: PropTypes.bool.isRequired,
    scheduling: PropTypes.bool.isRequired,
    review: PropTypes.bool.isRequired,
  }).isRequired,
  links: PropTypes.shape({
    embed: PropTypes.string.isRequired,
    widget: PropTypes.string.isRequired,
    smtp: PropTypes.string.isRequired,
    scheduling: PropTypes.string.isRequired,
    review: PropTypes.string.isRequired,
  }).isRequired,
  onNavigate: PropTypes.func.isRequired,
};
