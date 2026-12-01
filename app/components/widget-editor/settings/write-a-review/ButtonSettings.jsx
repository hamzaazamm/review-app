import { ColorField } from "@/components/common/ColorField";
import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import {
  STYLE_FIELD_LABELS,
  WRITE_REVIEW_ALIGNMENT_OPTIONS,
  WRITE_REVIEW_BUTTON_COLOR_FIELDS,
  WRITE_REVIEW_BUTTON_WIDTH_OPTIONS,
} from "@/utils/constants/branding";
import { APP_PATHS } from "@/utils/constants/paths";
import {
  BlockStack,
  Box,
  Button,
  Checkbox,
  Divider,
  InlineGrid,
  InlineStack,
  Link,
  RangeSlider,
  Select,
  Text,
  TextField,
} from "@shopify/polaris";
import PropTypes from "prop-types";

export function ButtonSettings({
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
  const allButtonStylesOverridden =
    WRITE_REVIEW_BUTTON_COLOR_FIELDS.every((f) => styleEnabled[f]) &&
    (styleEnabled.borderRadius ?? false);

  const handleMasterStyleToggle = (enabled) => {
    WRITE_REVIEW_BUTTON_COLOR_FIELDS.forEach((f) => onStyleToggle(f, enabled));
    onStyleToggle("borderRadius", enabled);
  };

  return (
    <CollapsibleSectionCard
      id="write-review-button-section"
      title="Write a Review Button"
      description="Button text, sizing, alignment, and colors."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="400">
        <TextField
          label="Button text"
          value={String(behavior.buttonText ?? "Write a Review")}
          onChange={(v) => onBehaviorChange("buttonText", v)}
          autoComplete="off"
        />

        <Select
          label="Button width"
          options={WRITE_REVIEW_BUTTON_WIDTH_OPTIONS}
          value={String(behavior.buttonWidth ?? "full")}
          onChange={(v) => onBehaviorChange("buttonWidth", v)}
        />

        {behavior.buttonWidth === "auto" ? (
          <Select
            label="Button alignment"
            options={WRITE_REVIEW_ALIGNMENT_OPTIONS}
            value={String(behavior.buttonAlignment ?? "center")}
            onChange={(v) => onBehaviorChange("buttonAlignment", v)}
          />
        ) : (
          <InlineGrid columns={2} gap="400">
            <RangeSlider
              label={`Left margin: ${behavior.buttonMarginLeft ?? 0}px`}
              min={0}
              max={120}
              step={4}
              value={Number(behavior.buttonMarginLeft ?? 0)}
              onChange={(v) => onBehaviorChange("buttonMarginLeft", v)}
              output
            />
            <RangeSlider
              label={`Right margin: ${behavior.buttonMarginRight ?? 0}px`}
              min={0}
              max={120}
              step={4}
              value={Number(behavior.buttonMarginRight ?? 0)}
              onChange={(v) => onBehaviorChange("buttonMarginRight", v)}
              output
            />
          </InlineGrid>
        )}

        <Divider />

        <Checkbox
          label="Override button styles"
          checked={allButtonStylesOverridden}
          onChange={handleMasterStyleToggle}
        />
        {allButtonStylesOverridden ? (
          <BlockStack gap="400">
            <InlineGrid columns={{ xs: 1, sm: 2 }} gap="400">
              {WRITE_REVIEW_BUTTON_COLOR_FIELDS.map((field) => (
                <ColorField
                  key={field}
                  label={STYLE_FIELD_LABELS[field]}
                  value={styleValues[field] ?? brandingValues[field]}
                  onChange={(v) => onStyleChange(field, v)}
                />
              ))}
            </InlineGrid>
            <RangeSlider
              label={`Border radius: ${styleValues.borderRadius ?? brandingValues.borderRadius}px`}
              min={0}
              max={28}
              value={Number(styleValues.borderRadius ?? brandingValues.borderRadius)}
              onChange={(v) => onStyleChange("borderRadius", v)}
              output
            />
            <Divider />
            <Box paddingBlockStart="200">
              <InlineStack align="end">
                <Button variant="secondary" tone="critical" onClick={onReset}>
                  Reset to branding defaults
                </Button>
              </InlineStack>
            </Box>
          </BlockStack>
        ) : (
          <Text tone="subdued" variant="bodySm">
            Using styles from{" "}
            <Link url={APP_PATHS.settingsBranding}>Branding settings</Link>.
            Enable override to customize.
          </Text>
        )}
      </BlockStack>
    </CollapsibleSectionCard>
  );
}

ButtonSettings.propTypes = {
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
