import { BRANDING_PRESETS } from "@/utils/constants/branding";
import { BlockStack, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

const PRESET_KEYS = ["starColor", "primaryColor", "textColor", "bgColor", "borderColor", "borderRadius"];

function isActive(form, preset) {
  return PRESET_KEYS.every((k) => String(form[k]) === String(preset[k]));
}

export default function BrandingPresetPicker({ form, onSelect }) {
  return (
    <InlineStack gap="200" wrap>
      {BRANDING_PRESETS.map((preset) => {
        const active = isActive(form, preset);
        return (
          <button
            key={preset.label}
            type="button"
            onClick={() => onSelect(preset)}
            style={{
              border: active ? `2px solid ${preset.primaryColor}` : "1px solid #e1e3e5",
              borderRadius: 8,
              padding: "10px 14px",
              background: active ? `${preset.primaryColor}12` : "#ffffff",
              cursor: "pointer",
              minWidth: 90,
            }}
          >
            <BlockStack gap="100" inlineAlign="center">
              <InlineStack gap="100">
                <div style={{ width: 14, height: 14, borderRadius: 999, background: preset.starColor }} />
                <div style={{ width: 14, height: 14, borderRadius: 999, background: preset.primaryColor }} />
              </InlineStack>
              <Text variant="bodySm" fontWeight={active ? "semibold" : "regular"}>
                {preset.label}
              </Text>
            </BlockStack>
          </button>
        );
      })}
    </InlineStack>
  );
}

BrandingPresetPicker.propTypes = {
  form: PropTypes.shape({
    starColor: PropTypes.string.isRequired,
    primaryColor: PropTypes.string.isRequired,
    textColor: PropTypes.string.isRequired,
    bgColor: PropTypes.string.isRequired,
    borderColor: PropTypes.string.isRequired,
    borderRadius: PropTypes.number.isRequired,
  }).isRequired,
  onSelect: PropTypes.func.isRequired,
};
