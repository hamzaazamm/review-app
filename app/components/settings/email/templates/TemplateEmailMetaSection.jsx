import { BlockStack, Text, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";
import { useCallback } from "react";

export default function TemplateEmailMetaSection({ settings, onUpdate }) {
  const handleSubjectChange = useCallback((v) => onUpdate({ subject: v }), [onUpdate]);
  const handlePreheaderChange = useCallback((v) => onUpdate({ preheaderText: v }), [onUpdate]);

  return (
    <BlockStack gap="200">
      <Text variant="headingSm" fontWeight="semibold">Email</Text>
      <TextField
        label="Subject line"
        value={settings.subject || ""}
        onChange={handleSubjectChange}
        autoComplete="off"
        placeholder="Auto-generated from template settings"
        helpText="Leave blank to use the auto-generated subject."
      />
      <TextField
        label="Preview text"
        value={settings.preheaderText || ""}
        onChange={handlePreheaderChange}
        autoComplete="off"
        placeholder="Brief summary shown in inbox before opening"
        helpText="Appears after the subject line in the email client preview."
      />
    </BlockStack>
  );
}

TemplateEmailMetaSection.propTypes = {
  settings: PropTypes.shape({
    subject: PropTypes.string,
    preheaderText: PropTypes.string,
  }).isRequired,
  onUpdate: PropTypes.func.isRequired,
};
