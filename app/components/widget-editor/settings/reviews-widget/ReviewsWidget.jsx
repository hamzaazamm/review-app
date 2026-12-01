import { BlockStack } from "@shopify/polaris";
import PropTypes from "prop-types";
import { DisplaySettings } from "./DisplaySettings";
import { GeneralSettings } from "./GeneralSettings";
import { StyleSettings } from "./StyleSettings";

export function ReviewsWidgetSettings({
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
      <GeneralSettings
        behavior={behavior}
        open={openSections.general}
        onToggle={() => toggleSection("general")}
        onBehaviorChange={handleBehaviorChange}
      />
      <DisplaySettings
        behavior={behavior}
        open={openSections.display}
        onToggle={() => toggleSection("display")}
        onBehaviorChange={handleBehaviorChange}
      />
      <StyleSettings
        behavior={behavior}
        styleEnabled={styleEnabled}
        styleValues={styleValues}
        brandingValues={brandingValues}
        open={openSections.styles}
        onToggle={() => toggleSection("styles")}
        onBehaviorChange={handleBehaviorChange}
        onStyleToggle={handleStyleToggle}
        onStyleChange={handleStyleChange}
        onReset={handleReset}
      />
    </BlockStack>
  );
}

ReviewsWidgetSettings.propTypes = {
  behavior: PropTypes.object.isRequired,
  styleEnabled: PropTypes.object.isRequired,
  styleValues: PropTypes.object.isRequired,
  brandingValues: PropTypes.object.isRequired,
  openSections: PropTypes.shape({
    general: PropTypes.bool.isRequired,
    display: PropTypes.bool.isRequired,
    styles: PropTypes.bool.isRequired,
  }).isRequired,
  toggleSection: PropTypes.func.isRequired,
  handleBehaviorChange: PropTypes.func.isRequired,
  handleStyleToggle: PropTypes.func.isRequired,
  handleStyleChange: PropTypes.func.isRequired,
  handleReset: PropTypes.func.isRequired,
};
