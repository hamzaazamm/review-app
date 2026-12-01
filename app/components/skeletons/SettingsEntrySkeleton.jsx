import { Spinner } from "@shopify/polaris";

export function SettingsEntrySkeleton() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, minHeight: "60vh" }}>
      <Spinner size="large" />
    </div>
  );
}
