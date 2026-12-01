import { DISABLED_SELECTED_TEMPLATE_ERROR } from "@/utils/constants/emailTemplates";
import { Badge, Banner, BlockStack, Checkbox, InlineStack, Text, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function TemplateStatusSection({ activeDirty, settings, onUpdate }) {
  return (
    <BlockStack gap="200">
      <BlockStack gap="150">
        <InlineStack align="space-between" blockAlign="center">
          <Text variant="headingSm" fontWeight="semibold">Template Settings</Text>
          {activeDirty && <Badge tone="attention">Unsaved</Badge>}
        </InlineStack>
        {settings.isSelected && (
          <Text variant="bodySm" tone="success">
            This template is active for review request emails.
          </Text>
        )}
        {settings.isActive === false && (
          <Banner tone="warning">{DISABLED_SELECTED_TEMPLATE_ERROR}</Banner>
        )}
        <Checkbox
          label="Enable this template"
          checked={settings.isActive ?? true}
          onChange={(isActive) => onUpdate({ isActive })}
        />
      </BlockStack>

      <TextField
        label="Template name"
        value={settings.templateName || ""}
        onChange={(templateName) => onUpdate({ templateName })}
        autoComplete="off"
      />
    </BlockStack>
  );
}

TemplateStatusSection.propTypes = {
  activeDirty: PropTypes.bool.isRequired,
  settings: PropTypes.shape({
    isActive: PropTypes.bool,
    isSelected: PropTypes.bool,
    templateName: PropTypes.string,
  }).isRequired,
  onUpdate: PropTypes.func.isRequired,
};
