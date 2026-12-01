import { ColorField } from "@/components/common/ColorField";
import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import { STYLE_FIELD_LABELS } from "@/utils/constants/branding";
import { APP_PATHS } from "@/utils/constants/paths";
import {
  BlockStack,
  Button,
  Checkbox,
  InlineGrid,
  InlineStack,
  Link,
  RangeSlider,
  Text,
} from "@shopify/polaris";
import PropTypes from "prop-types";

export function StyleCard({
  colorStyleFields,
  hasBorderRadius,
  styleEnabled,
  styleValues,
  brandingValues,
  open,
  onToggle,
  onStyleToggle,
  onStyleChange,
  onReset,
}) {
  return (
    <CollapsibleSectionCard
      id="appearance-section"
      title="Widget Style"
      description="Override global branding colors for this widget."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="400">
        <InlineStack align="end">
          <Button variant="plain" tone="critical" onClick={onReset}>
            Reset to branding defaults
          </Button>
        </InlineStack>

        <InlineGrid columns={{ xs: 1, sm: 2 }} gap="500">
          {colorStyleFields.map((field) => (
            <BlockStack key={field} gap="200">
              <Checkbox
                label={`Override: ${STYLE_FIELD_LABELS[field]}`}
                checked={styleEnabled[field]}
                onChange={(enabled) => onStyleToggle(field, enabled)}
              />
              <ColorField
                label={
                  styleEnabled[field]
                    ? STYLE_FIELD_LABELS[field]
                    : `${STYLE_FIELD_LABELS[field]} — branding default`
                }
                value={styleEnabled[field] ? styleValues[field] : brandingValues[field]}
                onChange={(v) => onStyleChange(field, v)}
                disabled={!styleEnabled[field]}
              />
            </BlockStack>
          ))}
        </InlineGrid>

        <Text tone="subdued" variant="bodySm">
          Uncheck to inherit from{" "}
          <Link url={APP_PATHS.settingsBranding}>Branding settings</Link>.
        </Text>

        {hasBorderRadius && (
          <BlockStack gap="200">
            <Checkbox
              label="Override: Border radius"
              checked={styleEnabled.borderRadius}
              onChange={(enabled) => onStyleToggle("borderRadius", enabled)}
            />
            <RangeSlider
              label={`Border radius: ${styleEnabled.borderRadius ? styleValues.borderRadius : brandingValues.borderRadius}px${!styleEnabled.borderRadius ? " — branding default" : ""}`}
              min={0}
              max={20}
              value={
                styleEnabled.borderRadius ? styleValues.borderRadius : brandingValues.borderRadius
              }
              onChange={(v) => onStyleChange("borderRadius", v)}
              disabled={!styleEnabled.borderRadius}
              output
            />
          </BlockStack>
        )}
      </BlockStack>
    </CollapsibleSectionCard>
  );
}

StyleCard.propTypes = {
  colorStyleFields: PropTypes.arrayOf(PropTypes.string).isRequired,
  hasBorderRadius: PropTypes.bool.isRequired,
  styleEnabled: PropTypes.object.isRequired,
  styleValues: PropTypes.object.isRequired,
  brandingValues: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onStyleToggle: PropTypes.func.isRequired,
  onStyleChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};
