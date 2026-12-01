import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import {
  REVIEWS_WIDGET_CARD_FIELDS,
  REVIEWS_WIDGET_CONTROL_FIELDS,
  REVIEWS_WIDGET_SUMMARY_FIELDS,
} from "@/utils/constants/branding";
import { BlockStack, Checkbox, Divider, Text, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";

export function DisplaySettings({ behavior, open, onToggle, onBehaviorChange }) {
  const layout = behavior.layout ?? "carousel";

  return (
    <CollapsibleSectionCard
      id="reviews-display-section"
      title="Display"
      description="Choose which review content and controls appear on the storefront."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="200">
        <BlockStack gap="100">
          <Text variant="headingSm" as="h3">
            Summary
          </Text>
          {REVIEWS_WIDGET_SUMMARY_FIELDS.map(([key, label]) => (
            <Checkbox
              key={key}
              label={label}
              checked={behavior[key] ?? true}
              onChange={(value) => onBehaviorChange(key, value)}
            />
          ))}
        </BlockStack>

        <Divider />

        <BlockStack gap="100">
          <Text variant="headingSm" as="h3">
            Review cards
          </Text>
          {REVIEWS_WIDGET_CARD_FIELDS.map(([key, label]) => (
            <Checkbox
              key={key}
              label={label}
              checked={behavior[key] ?? true}
              onChange={(value) => onBehaviorChange(key, value)}
            />
          ))}
        </BlockStack>

        <Divider />

        <BlockStack gap="100">
          <Text variant="headingSm" as="h3">
            Controls
          </Text>
          {REVIEWS_WIDGET_CONTROL_FIELDS.map(([key, label]) => (
            <Checkbox
              key={key}
              label={label}
              checked={behavior[key] ?? true}
              onChange={(value) => onBehaviorChange(key, value)}
            />
          ))}
          {layout === "carousel" && (
            <Checkbox
              label="Show carousel arrows"
              checked={behavior.showCarouselArrows ?? true}
              onChange={(value) => onBehaviorChange("showCarouselArrows", value)}
            />
          )}
        </BlockStack>
        <Divider />
        <TextField
          label="Empty state message"
          value={String(behavior.emptyStateMessage ?? "No reviews yet.")}
          onChange={(value) => onBehaviorChange("emptyStateMessage", value)}
          autoComplete="off"
        />
      </BlockStack>
    </CollapsibleSectionCard>
  );
}

DisplaySettings.propTypes = {
  behavior: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onBehaviorChange: PropTypes.func.isRequired,
};
