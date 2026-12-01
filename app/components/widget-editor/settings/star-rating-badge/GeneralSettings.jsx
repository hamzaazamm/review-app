import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import {
  STAR_RATING_ALIGNMENT_OPTIONS,
  STAR_RATING_COUNT_FORMAT_OPTIONS,
  STAR_RATING_LAYOUT_OPTIONS,
  STAR_RATING_STAR_COUNT_OPTIONS,
  STAR_RATING_VISIBILITY_OPTIONS,
} from "@/utils/constants/branding";
import { BlockStack, Checkbox, Divider, Select, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export function GeneralSettings({ behavior, open, onToggle, onBehaviorChange }) {
  return (
    <CollapsibleSectionCard
      id="star-rating-general-section"
      title="General"
      description="Control where and how the badge appears on product pages."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="400">
        <Select
          label="Visibility"
          options={STAR_RATING_VISIBILITY_OPTIONS}
          value={String(behavior.visibilityMode ?? "hide_when_no_reviews")}
          onChange={(value) => onBehaviorChange("visibilityMode", value)}
        />
        <Select
          label="Number of stars"
          options={STAR_RATING_STAR_COUNT_OPTIONS}
          value={String(behavior.starCount ?? 5)}
          onChange={(value) => onBehaviorChange("starCount", Number(value))}
        />
        <Select
          label="Alignment"
          options={STAR_RATING_ALIGNMENT_OPTIONS}
          value={String(behavior.alignment ?? "left")}
          onChange={(value) => onBehaviorChange("alignment", value)}
        />
        <Select
          label="Layout"
          options={STAR_RATING_LAYOUT_OPTIONS}
          value={String(behavior.layout ?? "inline")}
          onChange={(value) => onBehaviorChange("layout", value)}
        />

        <Divider />

        <BlockStack gap="200">
          <Text variant="headingMd" tone="subdued">
            Display options
          </Text>
          <Checkbox
            label="Show rating number"
            checked={behavior.showRatingValue ?? true}
            onChange={(value) => onBehaviorChange("showRatingValue", value)}
          />
          <Checkbox
            label="Show review count"
            checked={behavior.showCount ?? true}
            onChange={(value) => onBehaviorChange("showCount", value)}
          />
          <Select
            label="Count format"
            options={STAR_RATING_COUNT_FORMAT_OPTIONS}
            value={String(behavior.countFormat ?? "short")}
            onChange={(value) => onBehaviorChange("countFormat", value)}
            disabled={behavior.showCount === false}
          />
        </BlockStack>
      </BlockStack>
    </CollapsibleSectionCard>
  );
}

GeneralSettings.propTypes = {
  behavior: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onBehaviorChange: PropTypes.func.isRequired,
};
