import { ColorField } from "@/components/common/ColorField";
import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import {
  FLOATING_TAB_POSITION_STYLES,
  FLOATING_TAB_STYLE_CHOICES,
  FLOATING_TAB_TEXT_POSITION_CHOICES,
  FLOATING_TAB_TEXT_STYLES,
  FLOATING_TAB_THEME_CHOICES,
  FLOATING_TAB_VERTICAL_POSITION_OPTIONS,
  STYLE_FIELD_LABELS,
} from "@/utils/constants/branding";
import {
  BlockStack,
  ChoiceList,
  Divider,
  InlineGrid,
  Link,
  RangeSlider,
  Select,
  Text,
  TextField,
} from "@shopify/polaris";
import PropTypes from "prop-types";

export function TabSettings({
  behavior,
  colorStyleFields,
  styleValues,
  brandingValues,
  open,
  onToggle,
  onBehaviorChange,
  onStyleChange,
}) {
  const showTextField = FLOATING_TAB_TEXT_STYLES.has(behavior.tabStyle ?? "stars_rating");
  const showPositionChoice = FLOATING_TAB_POSITION_STYLES.has(behavior.tabStyle ?? "stars_rating");
  const tabTheme = behavior.tabTheme ?? "default";

  return (
    <CollapsibleSectionCard
      id="tab-settings-section"
      title="Tab Settings"
      description="Configure how the floating tab appears on the storefront edge."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="400">
        <ChoiceList
          title="Tab style"
          choices={FLOATING_TAB_STYLE_CHOICES}
          selected={[behavior.tabStyle ?? "stars_rating"]}
          onChange={([v]) => onBehaviorChange("tabStyle", v)}
        />

        {showTextField && (
          <BlockStack gap="300">
            <TextField
              label="Tab label text"
              value={String(behavior.tabText ?? "Reviews")}
              onChange={(v) => onBehaviorChange("tabText", v)}
              autoComplete="off"
            />
            <RangeSlider
              label={`Tab text size: ${behavior.tabTextSize ?? 10}px`}
              min={8}
              max={16}
              step={1}
              value={Number(behavior.tabTextSize ?? 10)}
              onChange={(v) => onBehaviorChange("tabTextSize", v)}
              output
            />
          </BlockStack>
        )}

        {showPositionChoice && (
          <ChoiceList
            title="Text position"
            choices={FLOATING_TAB_TEXT_POSITION_CHOICES}
            selected={[behavior.tabTextPosition ?? "bottom"]}
            onChange={([v]) => onBehaviorChange("tabTextPosition", v)}
          />
        )}

        <Select
          label="Vertical position"
          options={FLOATING_TAB_VERTICAL_POSITION_OPTIONS}
          value={String(behavior.positionVertical ?? "middle")}
          onChange={(v) => onBehaviorChange("positionVertical", v)}
        />

        <Divider />

        <ChoiceList
          title="Widget theme"
          choices={FLOATING_TAB_THEME_CHOICES}
          selected={[tabTheme]}
          onChange={([v]) => onBehaviorChange("tabTheme", v)}
        />

        {tabTheme === "custom" && (
          <BlockStack gap="400">
            <Text variant="headingSm" as="h4">
              Styles
            </Text>
            <InlineGrid columns={{ xs: 1, sm: 2 }} gap="500">
              {colorStyleFields.map((field) => (
                <ColorField
                  key={field}
                  label={STYLE_FIELD_LABELS[field]}
                  value={styleValues[field] ?? brandingValues[field]}
                  onChange={(v) => onStyleChange(field, v)}
                />
              ))}
            </InlineGrid>
          </BlockStack>
        )}

        {tabTheme !== "custom" && (
          <Text tone="subdued" variant="bodySm">
            Using global branding colors.{" "}
            <Link onClick={() => onBehaviorChange("tabTheme", "custom")}>Customize</Link> to
            override.
          </Text>
        )}
      </BlockStack>
    </CollapsibleSectionCard>
  );
}

TabSettings.propTypes = {
  behavior: PropTypes.object.isRequired,
  colorStyleFields: PropTypes.arrayOf(PropTypes.string).isRequired,
  styleValues: PropTypes.object.isRequired,
  brandingValues: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onBehaviorChange: PropTypes.func.isRequired,
  onStyleChange: PropTypes.func.isRequired,
};
