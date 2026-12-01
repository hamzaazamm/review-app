import { AccentCard, IconTile } from "@/components/common";
import {
  Badge,
  BlockStack,
  Button,
  Text,
} from "@shopify/polaris";
import PropTypes from "prop-types";

export default function ImportOptionCard({
  accentColor,
  icon,
  iconTone,
  iconBackground,
  title,
  badge,
  badgeTone,
  description,
  highlights,
  children,
  buttonContent,
  buttonVariant,
  buttonLoading,
  buttonDisabled,
  onAction,
}) {
  return (
    <AccentCard accentColor={accentColor}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--p-space-500)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "var(--p-space-400)",
            minWidth: 0,
          }}
        >
          <div style={{ flexShrink: 0 }}>
            <IconTile source={icon} tone={iconTone} bgColor={iconBackground} />
          </div>

          <BlockStack gap="500">
            <BlockStack gap="150">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--p-space-200)",
                  flexWrap: "wrap",
                }}
              >
                <Text variant="headingMd" as="h2">
                  {title}
                </Text>
                <Badge tone={badgeTone}>{badge}</Badge>
              </div>

              <Text variant="bodySm" tone="subdued">
                {description}
              </Text>
            </BlockStack>

            {highlights?.length > 0 && (
              <div
                style={{
                  display: "flex",
                  gap: "var(--p-space-150)",
                  flexWrap: "wrap",
                }}
              >
                {highlights.map((highlight) => (
                  <Badge key={highlight}>{highlight}</Badge>
                ))}
              </div>
            )}

            {children}
          </BlockStack>
        </div>

        <div style={{ flexShrink: 0 }}>
          <Button
            variant={buttonVariant}
            loading={buttonLoading}
            disabled={buttonDisabled}
            onClick={onAction}
          >
            {buttonContent}
          </Button>
        </div>
      </div>
    </AccentCard>
  );
}

ImportOptionCard.propTypes = {
  accentColor: PropTypes.string.isRequired,
  icon: PropTypes.func.isRequired,
  iconTone: PropTypes.string.isRequired,
  iconBackground: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  badge: PropTypes.string.isRequired,
  badgeTone: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  highlights: PropTypes.arrayOf(PropTypes.string),
  children: PropTypes.node,
  buttonContent: PropTypes.string.isRequired,
  buttonVariant: PropTypes.string,
  buttonLoading: PropTypes.bool,
  buttonDisabled: PropTypes.bool,
  onAction: PropTypes.func.isRequired,
};
