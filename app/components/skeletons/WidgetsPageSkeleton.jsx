import { WidgetCardSkeleton } from "@/components/skeletons/WidgetCardSkeleton";
import { BlockStack, InlineGrid, Layout } from "@shopify/polaris";

export function WidgetsPageSkeleton() {
  return (
    <Layout.Section>
      <BlockStack gap="400">
        <InlineGrid columns={{ xs: 1, sm: 2, lg: 3, xl: 3 }} gap="400">
          <WidgetCardSkeleton />
          <WidgetCardSkeleton />
          <WidgetCardSkeleton />
          <WidgetCardSkeleton />
          <WidgetCardSkeleton />
        </InlineGrid>
      </BlockStack>
    </Layout.Section>
  );
}