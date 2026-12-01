import { BlockStack } from "@shopify/polaris";
import PropTypes from "prop-types";
import { ButtonSettings } from "./ButtonSettings";
import { ModalSettings } from "./ModalSettings";

export function WriteAReviewSettings({
  behavior,
  styleEnabled,
  styleValues,
  brandingValues,
  openSections,
  toggleSection,
  handleBehaviorChange,
  handleStyleToggle,
  handleStyleChange,
  handleReset,
}) {
  return (
    <BlockStack gap="300">
      <ButtonSettings
        behavior={behavior}
        styleEnabled={styleEnabled}
        styleValues={styleValues}
        brandingValues={brandingValues}
        open={openSections.button}
        onToggle={() => toggleSection("button")}
        onBehaviorChange={handleBehaviorChange}
        onStyleToggle={handleStyleToggle}
        onStyleChange={handleStyleChange}
        onReset={handleReset}
      />
      <ModalSettings
        behavior={behavior}
        styleEnabled={styleEnabled}
        styleValues={styleValues}
        brandingValues={brandingValues}
        open={openSections.modal}
        onToggle={() => toggleSection("modal")}
        onBehaviorChange={handleBehaviorChange}
        onStyleToggle={handleStyleToggle}
        onStyleChange={handleStyleChange}
        onReset={handleReset}
      />
    </BlockStack>
  );
}

WriteAReviewSettings.propTypes = {
  behavior: PropTypes.object.isRequired,
  styleEnabled: PropTypes.object.isRequired,
  styleValues: PropTypes.object.isRequired,
  brandingValues: PropTypes.object.isRequired,
  openSections: PropTypes.shape({
    button: PropTypes.bool,
    modal: PropTypes.bool,
  }).isRequired,
  toggleSection: PropTypes.func.isRequired,
  handleBehaviorChange: PropTypes.func.isRequired,
  handleStyleToggle: PropTypes.func.isRequired,
  handleStyleChange: PropTypes.func.isRequired,
  handleReset: PropTypes.func.isRequired,
};
