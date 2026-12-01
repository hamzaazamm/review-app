import { RECOMMENDED_APPS } from "@/utils/constants/recommended-apps";
import { Badge, BlockStack, Button, Card, InlineGrid, InlineStack, Text } from "@shopify/polaris";
import { useState } from "react";

export default function RecommendedAppsCard() {
  const [hoveredKey, setHoveredKey] = useState(null);

  return (
    <Card>
      <BlockStack gap="500">

        {/* Header */}
        <InlineStack align="space-between" blockAlign="center">
          <Text as="h2" variant="headingMd">Recommended apps</Text>
        </InlineStack>

        {/* Grid */}
        <InlineGrid columns={{ xs: 1, sm: 2, md: 4 }} gap="400">
          {RECOMMENDED_APPS.map((app) => {
            const isHovered = hoveredKey === app.key;
            return (
              <div
                key={app.key}
                onMouseEnter={() => setHoveredKey(app.key)}
                onMouseLeave={() => setHoveredKey(null)}
                style={{
                  borderRadius: 12,
                  border: app.installed
                    ? "1.5px solid #aee9d1"
                    : `1.5px solid ${isHovered ? "var(--p-color-border-emphasis)" : "var(--p-color-border)"}`,
                  background: app.installed
                    ? "#f3fdf8"
                    : isHovered
                    ? "var(--p-color-bg-surface-hover)"
                    : "var(--p-color-bg-surface)",
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.15s ease, background 0.15s ease",
                  transform: isHovered && !app.installed ? "translateY(-2px)" : "translateY(0)",
                  boxShadow: isHovered && !app.installed
                    ? "0 6px 16px rgba(0,0,0,0.09)"
                    : app.installed
                    ? "0 1px 4px rgba(16,185,129,0.10)"
                    : "0 1px 3px rgba(0,0,0,0.04)",
                  cursor: "default",
                }}
              >
                {/* Logo container */}
                <div style={{ position: "relative", width: 72, height: 72, alignSelf: "center" }}>
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: 16,
                      background: "#fff",
                      border: "1px solid var(--p-color-border)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                    }}
                  >
                    <img
                      src={app.logo}
                      alt={app.name}
                      style={{ width: 62, height: 62, objectFit: "contain" }}
                    />
                  </div>
                  {app.installed && (
                    <div
                      style={{
                        position: "absolute",
                        bottom: -5,
                        right: -5,
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        background: "#10b981",
                        border: "2px solid #fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg width="11" height="9" viewBox="0 0 9 7" fill="none">
                        <path d="M1 3.5L3.2 5.5L8 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Name + installed badge */}
                <BlockStack gap="100">
                  <Text as="p" variant="bodyMd" fontWeight="semibold">{app.name}</Text>
                  {app.installed && (
                    <InlineStack>
                      <Badge tone="success">Installed</Badge>
                    </InlineStack>
                  )}
                </BlockStack>

                {/* Description */}
                <div style={{ flex: 1 }}>
                  <Text as="p" variant="bodySm" tone="subdued">{app.description}</Text>
                </div>

                {/* Action */}
                {app.installed ? (
                  <Button size="slim" fullWidth disabled>
                    Installed app
                  </Button>
                ) : (
                  <Button size="slim" fullWidth url={app.url} external>
                    Install app
                  </Button>
                )}
              </div>
            );
          })}
        </InlineGrid>

      </BlockStack>
    </Card>
  );
}
