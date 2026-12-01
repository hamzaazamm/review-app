import { ColorField } from "@/components/common/ColorField";
import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import {
  FONT_FAMILY_OPTIONS,
  STYLE_FIELD_LABELS,
  WIDGET_STYLE_FIELDS,
} from "@/utils/constants/branding";
import {
  BlockStack,
  Button,
  Divider,
  InlineGrid,
  InlineStack,
  RangeSlider,
  Select,
  Text,
} from "@shopify/polaris";
import PropTypes from "prop-types";

const STYLE_FIELDS = WIDGET_STYLE_FIELDS["review-counter"];
const COLOR_FIELDS = STYLE_FIELDS.filter((field) => field !== "borderRadius");

export function StyleSettings({
  behavior,
  styleEnabled,
  styleValues,
  brandingValues,
  open,
  onToggle,
  onBehaviorChange,
  onStyleToggle,
  onStyleChange,
  onReset,
}) {
  const allStylesOverridden = STYLE_FIELDS.every((field) => styleEnabled[field]);
  const handleOverrideToggle = () => {
    STYLE_FIELDS.forEach((field) => onStyleToggle(field, !allStylesOverridden));
  };

  return (
    <CollapsibleSectionCard
      id="review-counter-styles"
      title="Style"
      description="Colors, typography, spacing, and card shape."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="400">
        <Select
          label="Font family"
          options={FONT_FAMILY_OPTIONS}
          value={String(behavior.fontFamily ?? "inherit")}
          onChange={(value) => onBehaviorChange("fontFamily", value)}
        />
        <InlineGrid columns={{ xs: 1, sm: 2 }} gap="400">
          <RangeSlider
            label={`Rating size: ${behavior.ratingFontSize ?? 28}px`}
            min={16}
            max={48}
            step={2}
            value={Number(behavior.ratingFontSize ?? 28)}
            onChange={(value) => onBehaviorChange("ratingFontSize", value)}
            output
          />
          <RangeSlider
            label={`Summary size: ${behavior.summaryFontSize ?? 14}px`}
            min={11}
            max={20}
            step={1}
            value={Number(behavior.summaryFontSize ?? 14)}
            onChange={(value) => onBehaviorChange("summaryFontSize", value)}
            output
          />
          <RangeSlider
            label={`Star size: ${behavior.starSize ?? 24}px`}
            min={12}
            max={40}
            step={2}
            value={Number(behavior.starSize ?? 24)}
            onChange={(value) => onBehaviorChange("starSize", value)}
            output
          />
          <RangeSlider
            label={`Vertical padding: ${behavior.paddingVertical ?? 16}px`}
            min={0}
            max={60}
            step={4}
            value={Number(behavior.paddingVertical ?? 16)}
            onChange={(value) => onBehaviorChange("paddingVertical", value)}
            output
          />
        </InlineGrid>

        <Divider />

        <InlineStack align="space-between" blockAlign="center">
          <BlockStack gap="100">
            <Text variant="headingSm" as="h3">
              Style overrides
            </Text>
            {!allStylesOverridden && (
              <Text tone="subdued" variant="bodySm">
                Using branding defaults. Enable override to customize these fields.
              </Text>
            )}
          </BlockStack>
          <Button pressed={allStylesOverridden} onClick={handleOverrideToggle}>
            {allStylesOverridden ? "Override enabled" : "Override styles"}
          </Button>
        </InlineStack>

        <InlineGrid columns={{ xs: 1, sm: 2 }} gap="400">
          {COLOR_FIELDS.map((field) => (
            <ColorField
              key={field}
              label={STYLE_FIELD_LABELS[field]}
              value={styleValues[field] ?? brandingValues[field]}
              onChange={(value) => onStyleChange(field, value)}
              disabled={!allStylesOverridden}
            />
          ))}
        </InlineGrid>

        <RangeSlider
          label={`Border radius: ${styleValues.borderRadius ?? brandingValues.borderRadius ?? 8}px`}
          min={0}
          max={32}
          step={1}
          value={Number(styleValues.borderRadius ?? brandingValues.borderRadius ?? 8)}
          onChange={(value) => onStyleChange("borderRadius", value)}
          disabled={!allStylesOverridden}
          output
        />

        {!allStylesOverridden && (
          <Text tone="subdued" variant="bodySm">
            Values are shown for reference and become editable when override is enabled.
          </Text>
        )}

        <Divider />

        <InlineStack align="end">
          <Button variant="secondary" tone="critical" onClick={onReset}>
            Reset to branding defaults
          </Button>
        </InlineStack>
      </BlockStack>
    </CollapsibleSectionCard>
  );
}

StyleSettings.propTypes = {
  behavior: PropTypes.object.isRequired,
  styleEnabled: PropTypes.object.isRequired,
  styleValues: PropTypes.object.isRequired,
  brandingValues: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onBehaviorChange: PropTypes.func.isRequired,
  onStyleToggle: PropTypes.func.isRequired,
  onStyleChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};
