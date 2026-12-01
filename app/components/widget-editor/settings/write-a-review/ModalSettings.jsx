import { ColorField } from "@/components/common/ColorField";
import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import {
  STYLE_FIELD_LABELS,
  WRITE_REVIEW_MODAL_COLOR_FIELDS,
  WRITE_REVIEW_MODAL_SIZE_OPTIONS,
} from "@/utils/constants/branding";
import { APP_PATHS } from "@/utils/constants/paths";
import {
  BlockStack,
  Box,
  Button,
  Checkbox,
  Divider,
  Icon,
  InlineGrid,
  InlineStack,
  Link,
  RangeSlider,
  Select,
  Tabs,
  Text,
  TextField,
  Tooltip,
} from "@shopify/polaris";
import { QuestionCircleIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import { useState } from "react";

const MODAL_TABS = [
  { id: "settings", content: "Settings" },
  { id: "style", content: "Style" },
  { id: "success-error", content: "Success / Error" },
];

export function ModalSettings({
  behavior,
  styleEnabled,
  styleValues,
  brandingValues,
  open,
  onToggle,
  onBehaviorChange,
  onStyleToggle,
  onStyleChange,
  onReset,
}) {
  const [activeTab, setActiveTab] = useState(0);

  const showTitle = behavior.showTitle ?? true;
  const allowImages = behavior.allowImages ?? false;
  const requireConsent = behavior.requireConsent ?? false;
  const autoClose = behavior.autoCloseOnSuccess ?? true;
  const allModalColorsOverridden = WRITE_REVIEW_MODAL_COLOR_FIELDS.every((f) => styleEnabled[f]);

  const handleMasterColorToggle = (enabled) => {
    WRITE_REVIEW_MODAL_COLOR_FIELDS.forEach((f) => onStyleToggle(f, enabled));
  };

  return (
    <CollapsibleSectionCard
      id="write-review-modal-section"
      title="Write a Review Modal"
      description="Modal copy, fields, styles, and advanced settings."
      open={open}
      onToggle={onToggle}
      padding={'0'}
    >
      <BlockStack gap="400">
        <BlockStack>
          <Tabs tabs={MODAL_TABS} selected={activeTab} onSelect={setActiveTab} fitted />
          <Divider />
        </BlockStack>
        <Box paddingInline="400" paddingBlockEnd={'400'}>
          {activeTab === 0 && (
            <BlockStack gap="400">
              <BlockStack gap="300">
                <TextField
                  label="Modal title"
                  value={String(behavior.modalTitle ?? "Write a Review")}
                  onChange={(v) => onBehaviorChange("modalTitle", v)}
                  autoComplete="off"
                />
                <InlineGrid columns={{ xs: 1, sm: 2 }} gap="400">
                  <TextField
                    label="Submit button text"
                    value={String(behavior.submitButtonText ?? "Submit Review")}
                    onChange={(v) => onBehaviorChange("submitButtonText", v)}
                    autoComplete="off"
                  />
                  <TextField
                    label="Cancel button text"
                    value={String(behavior.cancelButtonText ?? "Cancel")}
                    onChange={(v) => onBehaviorChange("cancelButtonText", v)}
                    autoComplete="off"
                  />
                </InlineGrid>
                <Divider />
              </BlockStack>
              <BlockStack gap="200">
                <Text variant="headingSm" as="h3">Fields</Text>
                <Checkbox
                  label="Show review title field"
                  checked={showTitle}
                  onChange={(v) => onBehaviorChange("showTitle", v)}
                />
                <Box paddingInlineStart="600">
                  <Checkbox
                    label="Require review title"
                    checked={behavior.requireTitle ?? false}
                    disabled={!showTitle}
                    onChange={(v) => onBehaviorChange("requireTitle", v)}
                  />
                </Box>
                <Checkbox
                  label="Show video URL field"
                  checked={behavior.showVideoUrl ?? false}
                  onChange={(v) => onBehaviorChange("showVideoUrl", v)}
                />
                <Checkbox
                  label="Allow image upload"
                  checked={allowImages}
                  onChange={(v) => onBehaviorChange("allowImages", v)}
                />
                <Box paddingInlineStart="600">
                  <RangeSlider
                    label={`Maximum images: ${behavior.maxImages ?? 5}`}
                    min={1}
                    max={5}
                    step={1}
                    value={Number(behavior.maxImages ?? 5)}
                    onChange={(v) => onBehaviorChange("maxImages", v)}
                    disabled={!allowImages}
                    output
                  />
                </Box>
                <RangeSlider
                  label={`Minimum review length: ${behavior.minReviewLength ?? 1} characters`}
                  min={1}
                  max={500}
                  step={1}
                  value={Number(behavior.minReviewLength ?? 1)}
                  onChange={(v) => onBehaviorChange("minReviewLength", v)}
                  output
                />
                <Divider />
              </BlockStack>

              <BlockStack gap="200">
                <Text variant="headingSm" as="h3">Advanced</Text>
                <BlockStack gap="200">
                  <Checkbox
                    label="Require consent checkbox"
                    checked={requireConsent}
                    onChange={(v) => onBehaviorChange("requireConsent", v)}
                  />
                  <Box paddingInlineStart="600">
                    <TextField
                      label="Consent text"
                      value={String(behavior.consentText ?? "I confirm this review is based on my own experience.")}
                      onChange={(v) => onBehaviorChange("consentText", v)}
                      disabled={!requireConsent}
                      autoComplete="off"
                      multiline={2}
                    />
                  </Box>
                  <Checkbox
                    label={(
                      <InlineStack gap="100" blockAlign="center">
                        <span>Enable spam honeypot</span>
                        <Tooltip content="Adds a hidden field that real customers do not see. Bots often fill it, so submissions with that field are blocked.">
                          <Icon source={QuestionCircleIcon} tone="subdued" />
                        </Tooltip>
                      </InlineStack>
                    )}
                    checked={behavior.enableHoneypot ?? false}
                    onChange={(v) => onBehaviorChange("enableHoneypot", v)}
                  />
                </BlockStack>
              </BlockStack>
            </BlockStack>
          )}

          {activeTab === 1 && (
            <BlockStack gap="400">
              <Select
                label="Modal size"
                options={WRITE_REVIEW_MODAL_SIZE_OPTIONS}
                value={String(behavior.modalSize ?? "default")}
                onChange={(v) => onBehaviorChange("modalSize", v)}
              />
              {behavior.modalSize === "custom" && (
                <RangeSlider
                  label={`Custom width: ${behavior.modalCustomWidth ?? 560}px`}
                  min={320}
                  max={900}
                  step={20}
                  value={Number(behavior.modalCustomWidth ?? 560)}
                  onChange={(v) => onBehaviorChange("modalCustomWidth", v)}
                  output
                />
              )}
              <Checkbox
                label="Override modal colors"
                checked={allModalColorsOverridden}
                onChange={handleMasterColorToggle}
              />
              {allModalColorsOverridden ? (
                <InlineGrid columns={{ xs: 1, sm: 2 }} gap="400">
                  {WRITE_REVIEW_MODAL_COLOR_FIELDS.map((field) => (
                    <ColorField
                      key={field}
                      label={STYLE_FIELD_LABELS[field]}
                      value={styleValues[field] ?? brandingValues[field]}
                      onChange={(v) => onStyleChange(field, v)}
                    />
                  ))}
                </InlineGrid>
              ) : (
                <Text tone="subdued" variant="bodySm">
                  Using colors from{" "}
                  <Link url={APP_PATHS.settingsBranding}>Branding settings</Link>.
                  Enable override to customize.
                </Text>
              )}
              <Divider />
              <InlineStack align="end">
                <Button variant="secondary" tone="critical" onClick={onReset}>
                  Reset modal colors
                </Button>
              </InlineStack>
            </BlockStack>
          )}

          {activeTab === 2 && (
            <BlockStack gap="500">

              {/* ── Success ── */}
              <BlockStack gap="200">
                <InlineStack align="space-between" blockAlign="center">
                  <Text variant="headingSm" as="h3">Success</Text>
                  <Tooltip content="Preview only — success message always displays on the storefront">
                    <Icon source={QuestionCircleIcon} tone="subdued" />
                  </Tooltip>
                </InlineStack>
                <Checkbox
                  label="Show success message"
                  checked={behavior.showSuccessMessage ?? false}
                  onChange={(v) => onBehaviorChange("showSuccessMessage", v)}
                />
                {(behavior.showSuccessMessage ?? false) && (
                  <BlockStack gap="400">
                    <TextField
                      label="Message text"
                      value={String(behavior.successMessage ?? "Thank you! Your review has been submitted.")}
                      onChange={(v) => onBehaviorChange("successMessage", v)}
                      autoComplete="off"
                      multiline={2}
                    />
                    <InlineGrid columns={2} gap="400">
                      <ColorField
                        label="Background color"
                        value={behavior.successBgColor ?? "#f0fdf4"}
                        onChange={(v) => onBehaviorChange("successBgColor", v)}
                      />
                      <ColorField
                        label="Text color"
                        value={behavior.successTextColor ?? "#166534"}
                        onChange={(v) => onBehaviorChange("successTextColor", v)}
                      />
                    </InlineGrid>
                    <RangeSlider
                      label={`Font size: ${behavior.successFontSize ?? 13}px`}
                      min={10}
                      max={20}
                      step={1}
                      value={Number(behavior.successFontSize ?? 13)}
                      onChange={(v) => onBehaviorChange("successFontSize", v)}
                      output
                    />
                  </BlockStack>
                )}
                <Checkbox
                  label="Auto-close after success"
                  checked={autoClose}
                  onChange={(v) => onBehaviorChange("autoCloseOnSuccess", v)}
                />
                {autoClose && (
                  <Box paddingInlineStart="600">
                    <RangeSlider
                      label={`Auto-close delay: ${behavior.autoCloseDelay ?? 2000}ms`}
                      min={500}
                      max={10000}
                      step={500}
                      value={Number(behavior.autoCloseDelay ?? 2000)}
                      onChange={(v) => onBehaviorChange("autoCloseDelay", v)}
                      output
                    />
                  </Box>
                )}
              </BlockStack>

              <Divider />

              {/* ── Error ── */}
              <BlockStack gap="200">
                <InlineStack align="space-between" blockAlign="center">
                  <Text variant="headingSm" as="h3">Error</Text>
                  <Tooltip content="Preview only — error message always displays on the storefront">
                    <Icon source={QuestionCircleIcon} tone="subdued" />
                  </Tooltip>
                </InlineStack>
                <Checkbox
                  label="Show error message"
                  checked={behavior.showErrorMessage ?? false}
                  onChange={(v) => onBehaviorChange("showErrorMessage", v)}
                />
                {(behavior.showErrorMessage ?? false) && (
                  <BlockStack gap="400">
                    <TextField
                      label="Message text"
                      value={String(behavior.errorMessage ?? "Something went wrong. Please try again.")}
                      onChange={(v) => onBehaviorChange("errorMessage", v)}
                      autoComplete="off"
                      multiline={2}
                    />
                    <InlineGrid columns={2} gap="400">
                      <ColorField
                        label="Background color"
                        value={behavior.errorBgColor ?? "#fef2f2"}
                        onChange={(v) => onBehaviorChange("errorBgColor", v)}
                      />
                      <ColorField
                        label="Text color"
                        value={behavior.errorTextColor ?? "#991b1b"}
                        onChange={(v) => onBehaviorChange("errorTextColor", v)}
                      />
                    </InlineGrid>
                    <RangeSlider
                      label={`Font size: ${behavior.errorFontSize ?? 13}px`}
                      min={10}
                      max={20}
                      step={1}
                      value={Number(behavior.errorFontSize ?? 13)}
                      onChange={(v) => onBehaviorChange("errorFontSize", v)}
                      output
                    />
                  </BlockStack>
                )}
              </BlockStack>

            </BlockStack>
          )}
        </Box>
      </BlockStack>
    </CollapsibleSectionCard>
  );
}

ModalSettings.propTypes = {
  behavior: PropTypes.object.isRequired,
  styleEnabled: PropTypes.object.isRequired,
  styleValues: PropTypes.object.isRequired,
  brandingValues: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onBehaviorChange: PropTypes.func.isRequired,
  onStyleToggle: PropTypes.func.isRequired,
  onStyleChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};
