import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import { FLOATING_TAB_SHOW_ON_OPTIONS } from "@/utils/constants/branding";
import { BlockStack, Button, Checkbox, Divider, InlineStack, Select, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export function AdvancedSettings({
  behavior,
  open,
  onToggle,
  onBehaviorChange,
  onResetTab,
  onResetPopup,
  onResetAll,
}) {
  return (
    <CollapsibleSectionCard
      id="advanced-section"
      title="Advanced"
      description="Additional display options and reset controls."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="500">
        <Select
          label="Show on"
          options={FLOATING_TAB_SHOW_ON_OPTIONS}
          value={String(behavior.showOn ?? "all")}
          onChange={(v) => onBehaviorChange("showOn", v)}
        />

        <Checkbox
          label="Hide widget on mobile and tablet devices"
          helpText="The floating tab will only appear on desktop screens (width ≥ 1024 px)."
          checked={Boolean(behavior.hideOnMobile)}
          onChange={(v) => onBehaviorChange("hideOnMobile", v)}
        />

        <Divider />

        <BlockStack gap="200">
          <Text variant="bodySm" tone="subdued" as="p">
            Reset options
          </Text>
          <InlineStack gap="300" wrap>
            <Button variant="secondary" tone="critical" onClick={onResetTab}>
              Reset tab style
            </Button>
            <Button variant="secondary" tone="critical" onClick={onResetPopup}>
              Reset popup style
            </Button>
            <Button variant="secondary" tone="critical" onClick={onResetAll}>
              Reset all
            </Button>
          </InlineStack>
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
  onResetTab: PropTypes.func.isRequired,
  onResetPopup: PropTypes.func.isRequired,
  onResetAll: PropTypes.func.isRequired,
};
