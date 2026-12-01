import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import { STAR_RATING_CLICK_BEHAVIOR_OPTIONS } from "@/utils/constants/branding";
import { BlockStack, Button, ButtonGroup, Text, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";

export function AdvancedSettings({ behavior, open, onToggle, onBehaviorChange }) {
  const clickBehavior = behavior.clickBehavior ?? "none";

  return (
    <CollapsibleSectionCard
      id="star-rating-advanced-section"
      title="Advanced"
      description="Configure click behavior and fallback text for products without reviews."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="400">
        <BlockStack gap="200">
          <Text variant="headingMd" tone="subdued">
            Click behavior
          </Text>
          <ButtonGroup variant="segmented">
            {STAR_RATING_CLICK_BEHAVIOR_OPTIONS.map((option) => (
              <Button
                key={option.value}
                pressed={clickBehavior === option.value}
                onClick={() => onBehaviorChange("clickBehavior", option.value)}
              >
                {option.label}
              </Button>
            ))}
          </ButtonGroup>
          <Text tone="subdued" variant="bodySm">
            Scroll to reviews targets this app&apos;s Reviews Widget on the same product page.
          </Text>
        </BlockStack>

        <BlockStack gap="200">
          <Text variant="headingMd" tone="subdued">
            Empty state options
          </Text>
          <TextField
            label="Empty state text"
            value={String(behavior.emptyStateText ?? "No reviews yet")}
            onChange={(value) => onBehaviorChange("emptyStateText", value)}
            autoComplete="off"
            helpText="Used only when visibility is set to always show and the product has no reviews."
          />
        </BlockStack>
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
