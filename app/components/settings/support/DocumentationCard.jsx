import { PUBLIC_PATHS } from "@/utils/constants/paths";
import { HELP_TOPICS } from "@/utils/constants/support";
import {
  BlockStack,
  Box,
  Button,
  Card,
  Divider,
  Icon,
  InlineGrid,
  InlineStack,
  Link,
  Text,
} from "@shopify/polaris";
import { ExternalIcon } from "@shopify/polaris-icons";

export default function DocumentationCard() {
  return (
    <Card padding="0">
      <Box padding="400">
        <BlockStack gap="100">
          <Text variant="headingMd" fontWeight="semibold">
            Documentation
          </Text>
          <Text variant="bodySm" tone="subdued">
            Step-by-step guides for every feature — opens in a new tab.
          </Text>
        </BlockStack>
      </Box>
      <Divider />
      <Box padding="400">
        <InlineGrid columns={{ xs: 1, sm: 2 }} gap="300">
          {HELP_TOPICS.map((topic) => (
            <Box
              key={topic.label}
              background="bg-surface-secondary"
              borderWidth="025"
              borderColor="border"
              borderRadius="200"
              padding="300"
            >
              <BlockStack gap="100">
                <InlineStack gap="200" blockAlign="center">
                  <span>
                    <Icon source={topic.icon} tone="subdued" />
                  </span>
                  <Link url={topic.href} target="_blank" removeUnderline>
                    <Text variant="bodyMd" fontWeight="medium">
                      {topic.label} →
                    </Text>
                  </Link>
                </InlineStack>
                <Text variant="bodySm" tone="subdued">
                  {topic.desc}
                </Text>
              </BlockStack>
            </Box>
          ))}
        </InlineGrid>
      </Box>
      <Divider />
      <Box padding="400">
        <InlineStack align="space-between" blockAlign="center" gap="400">
          <BlockStack gap="050">
            <Text variant="bodyMd" fontWeight="medium">
              Full documentation
            </Text>
            <Text variant="bodySm" tone="subdued">
              All guides and feature references in one place
            </Text>
          </BlockStack>
          <Button icon={ExternalIcon} url={PUBLIC_PATHS.docs} target="_blank">
            View all docs
          </Button>
        </InlineStack>
      </Box>
    </Card>
  );
}
