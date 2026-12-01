import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import {
  BlockStack,
  Checkbox,
  ChoiceList,
  RangeSlider,
  Select,
  TextField,
} from "@shopify/polaris";
import PropTypes from "prop-types";

export function SettingsCard({ behaviorFields, behavior, open, onToggle, onBehaviorChange }) {
  return (
    <CollapsibleSectionCard
      id="settings-section"
      title="Settings"
      description="Configure how this widget behaves on your storefront."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="400">
        {behaviorFields.map((fieldDef) => {
          const val = behavior[fieldDef.key];
          if (fieldDef.type === "boolean") {
            return (
              <Checkbox
                key={fieldDef.key}
                label={fieldDef.label}
                checked={Boolean(val)}
                onChange={(v) => onBehaviorChange(fieldDef.key, v)}
              />
            );
          }
          if (fieldDef.type === "select") {
            return (
              <Select
                key={fieldDef.key}
                label={fieldDef.label}
                options={fieldDef.options}
                value={String(val)}
                onChange={(v) => onBehaviorChange(fieldDef.key, v)}
              />
            );
          }
          if (fieldDef.type === "choice") {
            return (
              <ChoiceList
                key={fieldDef.key}
                title={fieldDef.label}
                choices={fieldDef.choices}
                selected={[String(val)]}
                onChange={([v]) => onBehaviorChange(fieldDef.key, v)}
              />
            );
          }
          if (fieldDef.type === "range") {
            return (
              <RangeSlider
                key={fieldDef.key}
                label={`${fieldDef.label}: ${val}`}
                min={fieldDef.min}
                max={fieldDef.max}
                step={fieldDef.step}
                value={Number(val)}
                onChange={(v) => onBehaviorChange(fieldDef.key, v)}
                output
              />
            );
          }
          if (fieldDef.type === "text") {
            return (
              <TextField
                key={fieldDef.key}
                label={fieldDef.label}
                value={String(val ?? "")}
                onChange={(v) => onBehaviorChange(fieldDef.key, v)}
                autoComplete="off"
              />
            );
          }
          return null;
        })}
      </BlockStack>
    </CollapsibleSectionCard>
  );
}

SettingsCard.propTypes = {
  behaviorFields: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ).isRequired,
  behavior: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onBehaviorChange: PropTypes.func.isRequired,
};
