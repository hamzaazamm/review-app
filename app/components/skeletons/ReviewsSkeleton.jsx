import { BlockStack, Box, Card, InlineGrid, Page, SkeletonBodyText, SkeletonDisplayText } from "@shopify/polaris";

export function ReviewsSkeleton() {
  return (
    <Page fullWidth>
      <BlockStack gap="400">
        <InlineGrid columns={4} gap="400">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <BlockStack gap="200">
                <SkeletonDisplayText size="small" />
                <SkeletonBodyText lines={1} />
              </BlockStack>
            </Card>
          ))}
        </InlineGrid>
        <Card padding="0">
          <Box padding="400" borderBlockEndWidth="025" borderColor="border">
            <SkeletonDisplayText size="small" />
          </Box>
          <BlockStack gap="0">
            {Array.from({ length: 8 }).map((_, i) => (
              <Box key={i} padding="400" borderBlockEndWidth="025" borderColor="border">
                <SkeletonBodyText lines={1} />
              </Box>
            ))}
          </BlockStack>
        </Card>
        <Box paddingBlockEnd="600" />
      </BlockStack>
    </Page>
  );
}
