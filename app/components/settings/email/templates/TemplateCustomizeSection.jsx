import { ColorField } from "@/components/common/ColorField";
import RichTextField from "@/components/common/RichTextField";
import {
  EMAIL_CTA_WIDTH_OPTIONS,
  EMAIL_HEADLINE_PRESETS,
  EMAIL_REVIEW_TRIGGER_OPTIONS,
  EMAIL_REVIEW_TYPE_OPTIONS,
  EMAIL_TEMPLATE_BUTTON_RADIUS_OPTIONS,
  EMAIL_TEMPLATE_MODAL_DEFAULTS,
  EMAIL_TEMPLATE_STAR_COUNT_OPTIONS,
} from "@/utils/constants/emailTemplateModal";
import { BlockStack, Checkbox, Divider, Select, Text, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";
import { useCallback } from "react";

function GroupLabel({ children }) {
  return <Text variant="bodySm" tone="subdued" fontWeight="semibold">{children}</Text>;
}

GroupLabel.propTypes = { children: PropTypes.string.isRequired };

export default function TemplateCustomizeSection({ settings, onUpdate }) {
  const handleHeadlinePreset = useCallback((value) => {
    if (value) onUpdate({ headlineText: value });
  }, [onUpdate]);

  const handleHeadlineChange = useCallback((v) => onUpdate({ headlineText: v }), [onUpdate]);
  const handleMessageChange = useCallback((v) => onUpdate({ messageText: v }), [onUpdate]);
  const handleCtaChange = useCallback((v) => onUpdate({ ctaText: v }), [onUpdate]);

  return (
    <BlockStack gap="200">
      <Text variant="headingSm" fontWeight="semibold">Customise</Text>

      {/* Review settings */}
      <GroupLabel>Review settings</GroupLabel>
      <Select
        label="Type of review"
        options={EMAIL_REVIEW_TYPE_OPTIONS}
        value={settings.reviewType}
        onChange={(reviewType) => onUpdate({ reviewType })}
      />
      <Select
        label="Review trigger"
        options={EMAIL_REVIEW_TRIGGER_OPTIONS}
        value={settings.reviewTrigger}
        onChange={(reviewTrigger) => onUpdate({ reviewTrigger })}
      />
      <Checkbox
        label="Show star rating help text"
        checked={settings.showStarsHelpText ?? EMAIL_TEMPLATE_MODAL_DEFAULTS.showStarsHelpText}
        onChange={(showStarsHelpText) => onUpdate({ showStarsHelpText })}
      />
      <Select
        label="Stars shown in email"
        options={EMAIL_TEMPLATE_STAR_COUNT_OPTIONS}
        value={String(settings.starCount || EMAIL_TEMPLATE_MODAL_DEFAULTS.starCount)}
        onChange={(starCount) => onUpdate({ starCount: Number(starCount) })}
        disabled={settings.reviewTrigger === "nps"}
        helpText={
          settings.reviewTrigger === "nps"
            ? "Star count is hidden for Net Promoter Score templates."
            : "How many stars appear in the rating row."
        }
      />

      <Divider />

      {/* Content */}
      <GroupLabel>Content</GroupLabel>
      <Select
        label="Headline preset"
        options={EMAIL_HEADLINE_PRESETS}
        value=""
        onChange={handleHeadlinePreset}
        helpText="Pick a starting point or write your own below."
      />
      <RichTextField
        label="Email headline"
        value={settings.headlineText || ""}
        onChange={handleHeadlineChange}
        placeholder="Use sample headline"
        helpText="Supports bold, italic, and links. Template variables like {{customer_name}} work."
      />
      <RichTextField
        label="Message copy"
        value={settings.messageText || ""}
        onChange={handleMessageChange}
        placeholder="Use sample message"
        helpText="Leave blank to use default copy. Template variables work."
      />

      <Divider />

      {/* Button */}
      <GroupLabel>Button</GroupLabel>
      <TextField
        label="CTA button text"
        value={settings.ctaText || ""}
        onChange={handleCtaChange}
        autoComplete="off"
      />
      <Select
        label="Button width"
        options={EMAIL_CTA_WIDTH_OPTIONS}
        value={settings.ctaButtonWidth || EMAIL_TEMPLATE_MODAL_DEFAULTS.ctaButtonWidth}
        onChange={(ctaButtonWidth) => onUpdate({ ctaButtonWidth })}
      />
      <Select
        label="Button corners"
        options={EMAIL_TEMPLATE_BUTTON_RADIUS_OPTIONS}
        value={String(settings.buttonRadius ?? EMAIL_TEMPLATE_MODAL_DEFAULTS.buttonRadius)}
        onChange={(buttonRadius) => onUpdate({ buttonRadius: Number(buttonRadius) })}
      />

      <Divider />

      {/* Colors */}
      <GroupLabel>Colors</GroupLabel>
      <ColorField
        label="Accent color"
        value={settings.accentColor || ""}
        onChange={(accentColor) => onUpdate({ accentColor })}
      />
      <ColorField
        label="Star color"
        value={settings.starColor || ""}
        onChange={(starColor) => onUpdate({ starColor })}
      />
    </BlockStack>
  );
}

TemplateCustomizeSection.propTypes = {
  settings: PropTypes.shape({
    reviewType: PropTypes.string,
    reviewTrigger: PropTypes.string,
    showStarsHelpText: PropTypes.bool,
    starCount: PropTypes.number,
    headlineText: PropTypes.string,
    messageText: PropTypes.string,
    ctaText: PropTypes.string,
    ctaButtonWidth: PropTypes.string,
    buttonRadius: PropTypes.number,
    accentColor: PropTypes.string,
    starColor: PropTypes.string,
  }).isRequired,
  onUpdate: PropTypes.func.isRequired,
};
