import { BlockStack, Text, Thumbnail } from "@shopify/polaris";
import { REVIEW_APPS } from "../importApps.config";

export default function ReviewAppBadges() {
  return (
    <BlockStack gap="150">
      <Text variant="bodySm" tone="subdued">
        Supported now
      </Text>
      <div
        style={{
          display: "flex",
          gap: "var(--p-space-150)",
          flexWrap: "wrap",
        }}
      >
        {REVIEW_APPS.map((app) => (
          <Thumbnail
            key={app.key}
            source={app.logo}
            alt={app.name}
            size="small"
          />
        ))}
      </div>
    </BlockStack>
  );
}
