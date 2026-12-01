import { ColorField } from "@/components/common/ColorField";
import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import {
  FLOATING_TAB_MODAL_FIELDS,
  FLOATING_TAB_MODAL_LABELS,
  FLOATING_TAB_POPUP_THEME_CHOICES,
  FLOATING_TAB_WRITE_BTN_POSITION_OPTIONS,
  FLOATING_TAB_WRITE_BTN_SIZE_OPTIONS,
} from "@/utils/constants/branding";
import {
  BlockStack,
  Box,
  Button,
  Checkbox,
  ChoiceList,
  Divider,
  InlineGrid,
  RangeSlider,
  Select,
  Tabs,
  Text,
  TextField,
} from "@shopify/polaris";
import PropTypes from "prop-types";
import { useState } from "react";

const POPUP_COLOR_FIELDS = FLOATING_TAB_MODAL_FIELDS.filter(
  (f) => f !== "writeReviewBtnBgColor" && f !== "writeReviewBtnTextColor",
);

const WRITE_BTN_COLOR_FIELDS = ["writeReviewBtnBgColor", "writeReviewBtnTextColor"];

const POPUP_TABS = [
  { id: "general", content: "General" },
  { id: "display", content: "Display" },
  { id: "styles", content: "Styles" },
  { id: "write-review", content: "Write Review" },
];

export function PopupSettings({
  behavior,
  modalValues,
  open,
  onToggle,
  onBehaviorChange,
  onModalChange,
  onModalReset,
}) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <CollapsibleSectionCard
      id="popup-settings-section"
      title="Popup Settings"
      description="Configure the reviews popup modal content, layout, and colors."
      open={open}
      onToggle={onToggle}
      padding="0"
    >
      <BlockStack gap="400">
        <BlockStack gap="0">
          <Tabs tabs={POPUP_TABS} selected={activeTab} onSelect={setActiveTab} fitted />
          <Divider />
        </BlockStack>
        <Box padding={"400"}>
          {activeTab === 0 && (
            <BlockStack gap="400">
              <ChoiceList
                title="Popup theme"
                choices={FLOATING_TAB_POPUP_THEME_CHOICES}
                selected={[behavior.popupTheme ?? "default"]}
                onChange={([v]) => onBehaviorChange("popupTheme", v)}
              />
              <TextField
                label="Store reviews title"
                value={String(behavior.widgetTitle ?? "Customer Reviews")}
                onChange={(v) => onBehaviorChange("widgetTitle", v)}
                autoComplete="off"
              />
              <Divider />
              <Checkbox
                label="Limit reviews shown"
                checked={behavior.limitReviews ?? true}
                onChange={(v) => onBehaviorChange("limitReviews", v)}
                helpText="When off, all reviews are loaded at once"
              />
              {(behavior.limitReviews ?? true) && (
                <RangeSlider
                  label={`Reviews to show: ${behavior.reviewsPerPage ?? 20}`}
                  min={1}
                  max={1000}
                  step={1}
                  value={Number(behavior.reviewsPerPage ?? 20)}
                  onChange={(v) => onBehaviorChange("reviewsPerPage", v)}
                  output
                />
              )}
              <Divider />
              <RangeSlider
                label={`Popup width: ${behavior.popupWidth ?? 540}px`}
                min={320}
                max={1000}
                step={20}
                value={Number(behavior.popupWidth ?? 540)}
                onChange={(v) => onBehaviorChange("popupWidth", v)}
                output
              />
            </BlockStack>
          )}

          {activeTab === 1 && (
            <BlockStack gap="400">
              <BlockStack gap="200">
                <Text variant="headingSm" as="h4">
                  Review content
                </Text>
                <BlockStack gap="100">
                  <Checkbox
                    label="Show reviewer name"
                    checked={behavior.showName ?? true}
                    onChange={(v) => onBehaviorChange("showName", v)}
                  />
                  <Checkbox
                    label="Show review date"
                    checked={behavior.showDates ?? true}
                    onChange={(v) => onBehaviorChange("showDates", v)}
                  />
                  <Checkbox
                    label="Show review comment"
                    checked={behavior.showDescription ?? true}
                    onChange={(v) => onBehaviorChange("showDescription", v)}
                  />
                  <Checkbox
                    label="Show review images"
                    checked={behavior.showImages ?? true}
                    onChange={(v) => onBehaviorChange("showImages", v)}
                  />
                  <Checkbox
                    label="Show public replies"
                    checked={behavior.showPublicReply ?? true}
                    onChange={(v) => onBehaviorChange("showPublicReply", v)}
                  />
                </BlockStack>
              </BlockStack>

              <Divider />

              <BlockStack gap="200">
                <Text variant="headingSm" as="h4">
                  Search, filters &amp; sort
                </Text>
                <BlockStack gap="100">
                  <Checkbox
                    label="Show search bar"
                    checked={behavior.showSearch ?? true}
                    onChange={(v) => onBehaviorChange("showSearch", v)}
                  />
                  <Checkbox
                    label="Show filter button"
                    checked={behavior.showFilters ?? true}
                    onChange={(v) => onBehaviorChange("showFilters", v)}
                  />
                  <Checkbox
                    label="Show sort dropdown"
                    checked={behavior.showSort ?? true}
                    onChange={(v) => onBehaviorChange("showSort", v)}
                  />
                </BlockStack>
              </BlockStack>

              <Divider />

              <BlockStack gap="200">
                <Text variant="headingSm" as="h4">
                  Pagination
                </Text>
                <Checkbox
                  label="Show pagination controls"
                  checked={behavior.showPagination ?? true}
                  onChange={(v) => onBehaviorChange("showPagination", v)}
                />
              </BlockStack>
            </BlockStack>
          )}

          {activeTab === 2 && (
            <BlockStack gap="400">
              <BlockStack gap="300">
                <Checkbox
                  label="Override branding colors"
                  checked={behavior.overridePopupColors ?? false}
                  onChange={(v) => onBehaviorChange("overridePopupColors", v)}
                  helpText="Use custom popup colors instead of your global branding"
                />
                {(behavior.overridePopupColors ?? false) && (
                  <>
                    <Text variant="headingSm" as="h4">
                      Popup colors
                    </Text>
                    <InlineGrid columns={{ xs: 1, sm: 2 }} gap="300">
                      {POPUP_COLOR_FIELDS.map((field) => (
                        <ColorField
                          key={field}
                          label={FLOATING_TAB_MODAL_LABELS[field]}
                          value={modalValues[field]}
                          onChange={(v) => onModalChange(field, v)}
                        />
                      ))}
                    </InlineGrid>
                    <Button variant="secondary" tone="critical" onClick={onModalReset}>
                      Reset popup colors
                    </Button>
                  </>
                )}
              </BlockStack>

              <Divider />

              <BlockStack gap="300">
                <Text variant="headingSm" as="h4">
                  Font sizes
                </Text>
                <RangeSlider
                  label={`Reviewer name: ${behavior.nameFontSize ?? 15}px`}
                  min={10}
                  max={20}
                  step={1}
                  value={Number(behavior.nameFontSize ?? 15)}
                  onChange={(v) => onBehaviorChange("nameFontSize", v)}
                  output
                />
                <RangeSlider
                  label={`Review date: ${behavior.dateFontSize ?? 12}px`}
                  min={10}
                  max={16}
                  step={1}
                  value={Number(behavior.dateFontSize ?? 12)}
                  onChange={(v) => onBehaviorChange("dateFontSize", v)}
                  output
                />
                <RangeSlider
                  label={`Review title: ${behavior.titleFontSize ?? 14}px`}
                  min={12}
                  max={20}
                  step={1}
                  value={Number(behavior.titleFontSize ?? 14)}
                  onChange={(v) => onBehaviorChange("titleFontSize", v)}
                  output
                />
                <RangeSlider
                  label={`Comment text: ${behavior.commentFontSize ?? 13}px`}
                  min={10}
                  max={18}
                  step={1}
                  value={Number(behavior.commentFontSize ?? 13)}
                  onChange={(v) => onBehaviorChange("commentFontSize", v)}
                  output
                />
                <RangeSlider
                  label={`Star size: ${behavior.popupStarSize ?? 14}px`}
                  min={10}
                  max={20}
                  step={1}
                  value={Number(behavior.popupStarSize ?? 14)}
                  onChange={(v) => onBehaviorChange("popupStarSize", v)}
                  output
                />
              </BlockStack>
            </BlockStack>
          )}

          {activeTab === 3 && (
            <BlockStack gap="400">
              <Checkbox
                label="Show write a review button"
                checked={behavior.showWriteReviewButton ?? true}
                onChange={(v) => onBehaviorChange("showWriteReviewButton", v)}
              />

              {(behavior.showWriteReviewButton ?? true) && (
                <BlockStack gap="300">
                  <TextField
                    label="Button text"
                    value={String(behavior.writeReviewButtonText ?? "Write a Store Review")}
                    onChange={(v) => onBehaviorChange("writeReviewButtonText", v)}
                    autoComplete="off"
                  />
                  <Select
                    label="Button size"
                    options={FLOATING_TAB_WRITE_BTN_SIZE_OPTIONS}
                    value={String(behavior.writeReviewBtnSize ?? "medium")}
                    onChange={(v) => onBehaviorChange("writeReviewBtnSize", v)}
                  />
                  <Select
                    label="Button position"
                    options={FLOATING_TAB_WRITE_BTN_POSITION_OPTIONS}
                    value={String(behavior.writeReviewBtnPosition ?? "bottom")}
                    onChange={(v) => onBehaviorChange("writeReviewBtnPosition", v)}
                  />
                  <InlineGrid columns={{ xs: 1, sm: 2 }} gap="300">
                    {WRITE_BTN_COLOR_FIELDS.map((field) => (
                      <ColorField
                        key={field}
                        label={FLOATING_TAB_MODAL_LABELS[field]}
                        value={modalValues[field]}
                        onChange={(v) => onModalChange(field, v)}
                      />
                    ))}
                  </InlineGrid>
                </BlockStack>
              )}
            </BlockStack>
          )}
        </Box>
      </BlockStack>
    </CollapsibleSectionCard>
  );
}

PopupSettings.propTypes = {
  behavior: PropTypes.object.isRequired,
  modalValues: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onBehaviorChange: PropTypes.func.isRequired,
  onModalChange: PropTypes.func.isRequired,
  onModalReset: PropTypes.func.isRequired,
};
