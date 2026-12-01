import { ColorField } from "@/components/common/ColorField";
import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import { APP_PATHS } from "@/utils/constants/paths";
import {
  STYLE_FIELD_LABELS,
  WIDGET_STYLE_FIELDS,
} from "@/utils/constants/branding";
import {
  BlockStack,
  Button,
  Checkbox,
  Divider,
  InlineGrid,
  InlineStack,
  Link,
  RangeSlider,
  Text,
} from "@shopify/polaris";
import PropTypes from "prop-types";

const COLOR_FIELDS = WIDGET_STYLE_FIELDS["star-rating"];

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
  const allColorsOverridden = COLOR_FIELDS.every((field) => styleEnabled[field]);

  const handleMasterColorToggle = (enabled) => {
    COLOR_FIELDS.forEach((field) => onStyleToggle(field, enabled));
  };

  return (
    <CollapsibleSectionCard
      id="star-rating-styles-section"
      title="Style"
      description="Customize star colors, text colors, sizing, and spacing."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="400">
        <BlockStack gap="300">
          <Checkbox
            label="Override branding colors"
            checked={allColorsOverridden}
            onChange={handleMasterColorToggle}
          />
          {allColorsOverridden ? (
            <InlineGrid columns={{ xs: 1, sm: 2 }} gap="400">
              {COLOR_FIELDS.map((field) => (
                <ColorField
                  key={field}
                  label={STYLE_FIELD_LABELS[field]}
                  value={styleValues[field] ?? brandingValues[field]}
                  onChange={(value) => onStyleChange(field, value)}
                />
              ))}
            </InlineGrid>
          ) : (
            <Text tone="subdued" variant="bodySm">
              Using colors from{" "}
              <Link url={APP_PATHS.settingsBranding}>Branding settings</Link>.
              Enable override to customize this badge.
            </Text>
          )}
        </BlockStack>

        <Divider />

        <RangeSlider
          label={`Star size: ${behavior.starSize ?? 18}px`}
          min={12}
          max={36}
          step={1}
          value={Number(behavior.starSize ?? 18)}
          onChange={(value) => onBehaviorChange("starSize", value)}
          output
        />
        <RangeSlider
          label={`Text size: ${behavior.countSize ?? 13}px`}
          min={10}
          max={24}
          step={1}
          value={Number(behavior.countSize ?? 13)}
          onChange={(value) => onBehaviorChange("countSize", value)}
          output
        />
        <RangeSlider
          label={`Spacing: ${behavior.gap ?? 6}px`}
          min={0}
          max={24}
          step={1}
          value={Number(behavior.gap ?? 6)}
          onChange={(value) => onBehaviorChange("gap", value)}
          output
        />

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
