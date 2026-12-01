import { BlockStack } from "@shopify/polaris";
import PropTypes from "prop-types";
import { AdvancedSettings } from "./AdvancedSettings";
import { PopupSettings } from "./PopupSettings";
import { TabSettings } from "./TabSettings";

export function FloatingTabSettings({
  behavior,
  colorStyleFields,
  styleValues,
  brandingValues,
  modalValues,
  openSections,
  toggleSection,
  handleBehaviorChange,
  handleStyleChange,
  handleModalChange,
  handleModalReset,
  handleResetTab,
  handleResetPopup,
  handleResetAll,
}) {
  return (
    <BlockStack gap="300">
      <TabSettings
        behavior={behavior}
        colorStyleFields={colorStyleFields}
        styleValues={styleValues}
        brandingValues={brandingValues}
        open={openSections.tabSettings}
        onToggle={() => toggleSection("tabSettings")}
        onBehaviorChange={handleBehaviorChange}
        onStyleChange={handleStyleChange}
      />
      <PopupSettings
        behavior={behavior}
        modalValues={modalValues}
        open={openSections.popupSettings}
        onToggle={() => toggleSection("popupSettings")}
        onBehaviorChange={handleBehaviorChange}
        onModalChange={handleModalChange}
        onModalReset={handleModalReset}
      />
      <AdvancedSettings
        behavior={behavior}
        open={openSections.advanced}
        onToggle={() => toggleSection("advanced")}
        onBehaviorChange={handleBehaviorChange}
        onResetTab={handleResetTab}
        onResetPopup={handleResetPopup}
        onResetAll={handleResetAll}
      />
    </BlockStack>
  );
}

FloatingTabSettings.propTypes = {
  behavior: PropTypes.object.isRequired,
  colorStyleFields: PropTypes.arrayOf(PropTypes.string).isRequired,
  styleValues: PropTypes.object.isRequired,
  brandingValues: PropTypes.object.isRequired,
  modalValues: PropTypes.object.isRequired,

  openSections: PropTypes.shape({
    tabSettings: PropTypes.bool.isRequired,
    popupSettings: PropTypes.bool.isRequired,
    advanced: PropTypes.bool.isRequired,
  }).isRequired,

  toggleSection: PropTypes.func.isRequired,
  handleBehaviorChange: PropTypes.func.isRequired,
  handleStyleChange: PropTypes.func.isRequired,
  handleModalChange: PropTypes.func.isRequired,
  handleModalReset: PropTypes.func.isRequired,
  handleResetTab: PropTypes.func.isRequired,
  handleResetPopup: PropTypes.func.isRequired,
  handleResetAll: PropTypes.func.isRequired,
};
