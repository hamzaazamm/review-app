import { APP_PATHS } from "@/utils/constants/paths";
import { QUICK_LINKS } from "@/utils/constants/support";
import {
  BlockStack,
  Box,
  Card,
  Icon,
  InlineStack,
  Link,
  Text,
} from "@shopify/polaris";

export default function QuickLinksCard() {
  return (
    <Card padding="0">
      <Box padding="400">
        <BlockStack gap="300">
          <Text variant="headingMd" fontWeight="semibold">
            Quick links
          </Text>
          <Text variant="bodySm" tone="subdued">
            Jump to the most common settings or go directly to your{" "}
            <Link url={APP_PATHS.plans} removeUnderline>
              plan page
            </Link>{" "}
            to manage your subscription.
          </Text>
          <BlockStack gap="150">
            {QUICK_LINKS.map((link) => (
              <InlineStack key={link.label} gap="200" blockAlign="center">
                <span>
                  <Icon source={link.icon} tone="subdued" />
                </span>
                <Link url={link.href} removeUnderline>
                  <Text variant="bodySm">{link.label}</Text>
                </Link>
              </InlineStack>
            ))}
          </BlockStack>
        </BlockStack>
      </Box>
    </Card>
  );
}
