import { BlockStack, Box, Card, InlineStack, SkeletonBodyText, SkeletonDisplayText } from "@shopify/polaris";

export function WidgetCardSkeleton() {
  return (
    <Card padding="0">
      <BlockStack gap="0">
        <Box
          background="bg-surface-secondary"
          borderStartStartRadius="300"
          borderStartEndRadius="300"
          minHeight="160px"
        />
        <Box padding="400">
          <BlockStack gap="300">
            <InlineStack align="space-between" blockAlign="center">
              <SkeletonDisplayText size="small" />
              <SkeletonDisplayText size="small" />
            </InlineStack>
            <SkeletonBodyText lines={2} />
            <InlineStack gap="200">
              <SkeletonDisplayText size="small" />
              <SkeletonDisplayText size="small" />
            </InlineStack>
          </BlockStack>
        </Box>
      </BlockStack>
    </Card>
  );
}
