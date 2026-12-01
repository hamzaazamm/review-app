import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import {
  REVIEW_COUNTER_COUNT_FORMAT_OPTIONS,
  REVIEW_COUNTER_LAYOUT_OPTIONS,
  REVIEW_COUNTER_VISIBILITY_OPTIONS,
  STAR_RATING_ALIGNMENT_OPTIONS,
} from "@/utils/constants/branding";
import { BlockStack, Checkbox, Divider, Select, Text, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";

export function GeneralSettings({ behavior, open, onToggle, onBehaviorChange }) {
  const showSummaryText = behavior.showSummaryText ?? true;

  return (
    <CollapsibleSectionCard
      id="review-counter-general"
      title="General"
      description="Title, layout, visibility, and display options."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="400">
        <BlockStack gap="200">
          <Text variant="headingSm" as="h3">
            Layout
          </Text>
          <TextField
            label="Widget title"
            value={String(behavior.widgetTitle ?? "Loved by customers")}
            onChange={(value) => onBehaviorChange("widgetTitle", value)}
            disabled={behavior.showWidgetTitle === false}
            autoComplete="off"
          />
          <Select
            label="Layout"
            options={REVIEW_COUNTER_LAYOUT_OPTIONS}
            value={String(behavior.layout ?? "compact")}
            onChange={(value) => onBehaviorChange("layout", value)}
          />
          <Select
            label="Alignment"
            options={STAR_RATING_ALIGNMENT_OPTIONS}
            value={String(behavior.alignment ?? "center")}
            onChange={(value) => onBehaviorChange("alignment", value)}
          />
          <Select
            label="Visibility"
            options={REVIEW_COUNTER_VISIBILITY_OPTIONS}
            value={String(behavior.visibilityMode ?? "always")}
            onChange={(value) => onBehaviorChange("visibilityMode", value)}
          />
        </BlockStack>

        <Divider />

        <BlockStack gap="200">
          <Text variant="headingSm" as="h3">
            Display
          </Text>
          <Checkbox
            label="Show widget title"
            checked={behavior.showWidgetTitle ?? true}
            onChange={(value) => onBehaviorChange("showWidgetTitle", value)}
          />
          <Checkbox
            label="Show rating number"
            checked={behavior.showRatingNumber ?? true}
            onChange={(value) => onBehaviorChange("showRatingNumber", value)}
          />
          <Checkbox
            label="Show stars"
            checked={behavior.showStars ?? true}
            onChange={(value) => onBehaviorChange("showStars", value)}
          />
          <Checkbox
            label="Show review count"
            checked={behavior.showReviewCount ?? true}
            onChange={(value) => onBehaviorChange("showReviewCount", value)}
          />
          <Checkbox
            label="Show summary text"
            checked={showSummaryText}
            onChange={(value) => onBehaviorChange("showSummaryText", value)}
          />
          <Checkbox
            label="Show check icon"
            checked={behavior.showCheckIcon ?? true}
            onChange={(value) => onBehaviorChange("showCheckIcon", value)}
          />
          <Select
            label="Count format"
            options={REVIEW_COUNTER_COUNT_FORMAT_OPTIONS}
            value={String(behavior.countFormat ?? "based_on")}
            onChange={(value) => onBehaviorChange("countFormat", value)}
            disabled={!showSummaryText && !(behavior.showReviewCount ?? true)}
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
