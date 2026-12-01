import { BlockStack, Box, Card, InlineGrid, Layout, Page, SkeletonBodyText, SkeletonDisplayText } from "@shopify/polaris";

export function AnalyticsSkeleton() {
  return (
    <Page fullWidth>
      <BlockStack gap="400">
        <InlineGrid columns={6} gap="300">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <BlockStack gap="200">
                <SkeletonDisplayText size="small" />
                <SkeletonBodyText lines={1} />
              </BlockStack>
            </Card>
          ))}
        </InlineGrid>
        <Layout>
          <Layout.Section>
            <BlockStack gap="400">
              <Card>
                <BlockStack gap="300">
                  <SkeletonDisplayText size="small" />
                  <SkeletonBodyText lines={5} />
                </BlockStack>
              </Card>
              <Card>
                <BlockStack gap="300">
                  <SkeletonDisplayText size="small" />
                  <SkeletonBodyText lines={4} />
                </BlockStack>
              </Card>
            </BlockStack>
          </Layout.Section>
          <Layout.Section variant="oneThird">
            <BlockStack gap="400">
              {Array.from({ length: 3 }).map((_, i) => (
                <Card key={i}>
                  <BlockStack gap="200">
                    <SkeletonDisplayText size="small" />
                    <SkeletonBodyText lines={3} />
                  </BlockStack>
                </Card>
              ))}
            </BlockStack>
          </Layout.Section>
        </Layout>
        <Box paddingBlockEnd="600" />
      </BlockStack>
    </Page>
  );
}
