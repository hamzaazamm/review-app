import { ColorField } from "@/components/common/ColorField";
import { COLOR_FIELDS, STYLE_FIELD_LABELS } from "@/utils/constants/branding";
import { BlockStack, Box, Button, Card, Divider, InlineGrid, InlineStack, RangeSlider, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import BrandingPresetPicker from "./BrandingPresetPicker";

export default function BrandingSettingsForm({ form, onChange, onReset, onSelectPreset }) {
  return (
    <BlockStack gap="400">
      <Card padding="0">
        <BlockStack gap="200">
          <Box paddingBlockStart="400" paddingInline="400">
            <BlockStack gap="100">
              <Text variant="headingMd" as="h2">Quick themes</Text>
              <Text tone="subdued" variant="bodySm">
                Pick a palette to fill all color fields at once.
              </Text>
            </BlockStack>
          </Box>
          <Divider />
          <Box paddingInline="400" paddingBlockEnd="400" paddingBlockStart="200">
            <BrandingPresetPicker form={form} onSelect={onSelectPreset} />
          </Box>
        </BlockStack>
      </Card>

      <Card padding="0">
        <BlockStack gap="200">
          <Box paddingBlockStart="400" paddingInline="400">
            <BlockStack gap="100">
              <InlineStack align="space-between" blockAlign="center" wrap={false}>
                <Text variant="headingMd" as="h2">Brand colors</Text>
                <Button variant="secondary" size="slim" onClick={onReset}>
                  Reset to defaults
                </Button>
              </InlineStack>
              <Text tone="subdued" variant="bodySm">
                These defaults apply to all widgets unless a widget has custom colors in its Customize page.
              </Text>
            </BlockStack>
          </Box>
          <Divider />
          <Box padding="400">
            <InlineGrid columns={{ xs: 1, sm: 2 }} gap="400">
              {COLOR_FIELDS.map((field) => (
                <ColorField
                  key={field}
                  label={STYLE_FIELD_LABELS[field]}
                  value={form[field]}
                  onChange={(v) => onChange(field, v)}
                />
              ))}
            </InlineGrid>
          </Box>
        </BlockStack>
      </Card>

      <Card padding="0">
        <BlockStack gap="200">
          <Box paddingBlockStart="400" paddingInline="400">
            <BlockStack gap="100">
              <Text variant="headingMd" as="h2">Shape</Text>
              <Text tone="subdued" variant="bodySm">
                Controls the default corner radius used by widget cards, counters, and buttons.
              </Text>
            </BlockStack>
          </Box>
          <Divider />
          <Box padding="400">
            <RangeSlider
              label={`${STYLE_FIELD_LABELS.borderRadius}: ${form.borderRadius}px`}
              min={0}
              max={20}
              value={form.borderRadius}
              onChange={(v) => onChange("borderRadius", v)}
              output
            />
          </Box>
        </BlockStack>
      </Card>
    </BlockStack>
  );
}

BrandingSettingsForm.propTypes = {
  form: PropTypes.shape({
    starColor: PropTypes.string.isRequired,
    primaryColor: PropTypes.string.isRequired,
    textColor: PropTypes.string.isRequired,
    bgColor: PropTypes.string.isRequired,
    borderColor: PropTypes.string.isRequired,
    borderRadius: PropTypes.number.isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
  onSelectPreset: PropTypes.func.isRequired,
};
