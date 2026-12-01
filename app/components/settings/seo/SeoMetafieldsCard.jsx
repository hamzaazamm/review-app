import { SEO_REVIEW_METAFIELDS } from "@/utils/constants/settings";
import { Badge, BlockStack, Box, Card, Divider, InlineStack, Text } from "@shopify/polaris";

export default function SeoMetafieldsCard() {
  return (
    <Card padding="0">
      <Box paddingBlockStart="400" paddingBlockEnd="200" paddingInline="400">
        <BlockStack gap="050">
          <Text variant="headingMd" as="h2">Active metafields</Text>
          <Text variant="bodySm" tone="subdued">
            Shopify reads these standard metafields to generate Google Rich Snippet JSON-LD
            automatically — no theme code changes required.
          </Text>
        </BlockStack>
      </Box>
      <Divider />
      <Box padding="400">
        <BlockStack gap="300">
          {SEO_REVIEW_METAFIELDS.map((metafield) => (
            <InlineStack key={metafield.key} gap="300" blockAlign="center">
              <Badge tone="success">Active</Badge>
              <BlockStack gap="0">
                <Text variant="bodySm" fontWeight="semibold">{metafield.key}</Text>
                <Text variant="bodySm" tone="subdued">{metafield.description}</Text>
              </BlockStack>
            </InlineStack>
          ))}
        </BlockStack>
      </Box>
      <Divider />
      <Box padding="400">
        <Text variant="bodySm" tone="subdued">
          Metafields are updated automatically after every review status change. Manual sync is only
          needed if you bulk-imported reviews or suspect a sync gap.
        </Text>
      </Box>
    </Card>
  );
}
