import { useState } from "react";
import { ColorField } from "@/components/common/ColorField";
import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import {
  FONT_FAMILY_OPTIONS,
  REVIEWS_WIDGET_CARD_STYLE_OPTIONS,
  REVIEWS_WIDGET_COLOR_FIELDS,
  REVIEWS_WIDGET_STYLE_TABS,
  STYLE_FIELD_LABELS,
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
  Tabs,
  Text,
} from "@shopify/polaris";
import PropTypes from "prop-types";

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
  const [activeTab, setActiveTab] = useState(0);

  const allColorsOverridden = REVIEWS_WIDGET_COLOR_FIELDS.every((f) => styleEnabled[f]);

  const handleMasterColorToggle = (enabled) => {
    REVIEWS_WIDGET_COLOR_FIELDS.forEach((f) => onStyleToggle(f, enabled));
  };

  return (
    <CollapsibleSectionCard
      id="reviews-styles-section"
      title="Styles"
      description="Match this widget to your brand and storefront layout."
      open={open}
      onToggle={onToggle}
      padding="0"
    >
      <BlockStack gap="400">
        <Tabs tabs={REVIEWS_WIDGET_STYLE_TABS} selected={activeTab} onSelect={setActiveTab} fitted>
          <Divider />
          <Box padding="400">

            {activeTab === 0 && (
              <BlockStack gap="400">
                <Select
                  label="Card style"
                  options={REVIEWS_WIDGET_CARD_STYLE_OPTIONS}
                  value={String(behavior.cardStyle ?? "cards")}
                  onChange={(value) => onBehaviorChange("cardStyle", value)}
                />
                <RangeSlider
                  label={`Card spacing: ${behavior.cardSpacing ?? 20}px`}
                  min={8}
                  max={40}
                  step={2}
                  value={Number(behavior.cardSpacing ?? 20)}
                  onChange={(value) => onBehaviorChange("cardSpacing", value)}
                  output
                />
              </BlockStack>
            )}

            {activeTab === 1 && (
              <BlockStack gap="400">
                <Checkbox
                  label="Override branding colors"
                  checked={allColorsOverridden}
                  onChange={handleMasterColorToggle}
                />
                {allColorsOverridden && (
                  <InlineGrid columns={{ xs: 1, sm: 2 }} gap="400">
                    {REVIEWS_WIDGET_COLOR_FIELDS.map((field) => (
                      <ColorField
                        key={field}
                        label={STYLE_FIELD_LABELS[field]}
                        value={styleValues[field] ?? brandingValues[field]}
                        onChange={(value) => onStyleChange(field, value)}
                      />
                    ))}
                  </InlineGrid>
                )}
                {!allColorsOverridden && (
                  <Text tone="subdued" variant="bodySm">
                    Using colors from{" "}
                    <Link url={APP_PATHS.settingsBranding}>Branding settings</Link>.
                    Enable override to customize per-widget.
                  </Text>
                )}
              </BlockStack>
            )}

            {activeTab === 2 && (
              <BlockStack gap="400">
                <Select
                  label="Font family"
                  options={FONT_FAMILY_OPTIONS}
                  value={String(behavior.fontFamily ?? "inherit")}
                  onChange={(value) => onBehaviorChange("fontFamily", value)}
                />
                <BlockStack gap="200">
                  <Checkbox
                    label="Override border radius"
                    checked={styleEnabled.borderRadius}
                    onChange={(enabled) => onStyleToggle("borderRadius", enabled)}
                  />
                  <RangeSlider
                    label={`Border radius: ${styleEnabled.borderRadius ? styleValues.borderRadius : brandingValues.borderRadius}px${!styleEnabled.borderRadius ? " (branding default)" : ""}`}
                    min={0}
                    max={24}
                    value={
                      styleEnabled.borderRadius
                        ? styleValues.borderRadius
                        : brandingValues.borderRadius
                    }
                    onChange={(value) => onStyleChange("borderRadius", value)}
                    disabled={!styleEnabled.borderRadius}
                    output
                  />
                  {!styleEnabled.borderRadius && (
                    <Text tone="subdued" variant="bodySm">
                      Inheriting from{" "}
                      <Link url={APP_PATHS.settingsBranding}>Branding settings</Link>.
                    </Text>
                  )}
                </BlockStack>
              </BlockStack>
            )}

          </Box>
        </Tabs>

        <Divider />
        <Box padding="400">
          <InlineStack align="end">
            <Button variant="secondary" tone="critical" onClick={onReset}>
              Reset to branding defaults
            </Button>
          </InlineStack>
        </Box>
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
