import { ColorField } from "@/components/common/ColorField";
import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import { FLOATING_TAB_MODAL_FIELDS, FLOATING_TAB_MODAL_LABELS } from "@/utils/constants/branding";
import { BlockStack, Button, InlineGrid, InlineStack } from "@shopify/polaris";
import PropTypes from "prop-types";

export function ModalStyleCard({ modalValues, open, onToggle, onModalChange, onModalReset }) {
  return (
    <CollapsibleSectionCard
      id="modal-section"
      title="Popup Style"
      description="Colors for the reviews popup modal."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="400">
        <InlineStack align="end">
          <Button variant="plain" tone="critical" onClick={onModalReset}>
            Reset to defaults
          </Button>
        </InlineStack>

        <InlineGrid columns={{ xs: 1, sm: 2 }} gap="500">
          {FLOATING_TAB_MODAL_FIELDS.map((field) => (
            <ColorField
              key={field}
              label={FLOATING_TAB_MODAL_LABELS[field]}
              value={modalValues[field]}
              onChange={(v) => onModalChange(field, v)}
            />
          ))}
        </InlineGrid>
      </BlockStack>
    </CollapsibleSectionCard>
  );
}

ModalStyleCard.propTypes = {
  modalValues: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onModalChange: PropTypes.func.isRequired,
  onModalReset: PropTypes.func.isRequired,
};
