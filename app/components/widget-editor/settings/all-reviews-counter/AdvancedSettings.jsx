import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import { REVIEW_COUNTER_CLICK_BEHAVIOR_OPTIONS } from "@/utils/constants/branding";
import { BlockStack, Select, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";

export function AdvancedSettings({ behavior, open, onToggle, onBehaviorChange }) {
  return (
    <CollapsibleSectionCard
      id="review-counter-advanced"
      title="Advanced"
      description="Empty state and optional click behavior."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="400">
        <Select
          label="Click behavior"
          options={REVIEW_COUNTER_CLICK_BEHAVIOR_OPTIONS}
          value={String(behavior.clickBehavior ?? "none")}
          onChange={(value) => onBehaviorChange("clickBehavior", value)}
        />
        <TextField
          label="Empty state text"
          value={String(behavior.emptyStateText ?? "No reviews yet.")}
          onChange={(value) => onBehaviorChange("emptyStateText", value)}
          autoComplete="off"
        />
      </BlockStack>
    </CollapsibleSectionCard>
  );
}

AdvancedSettings.propTypes = {
  behavior: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onBehaviorChange: PropTypes.func.isRequired,
};
