import { CollapsibleSectionCard } from "@/components/widget-editor/CollapsibleSectionCard";
import {
  REVIEWS_WIDGET_LAYOUT_DEFAULTS,
  REVIEWS_WIDGET_LAYOUT_OPTIONS,
  REVIEWS_WIDGET_RATING_FILTER_OPTIONS,
  REVIEWS_WIDGET_SORT_OPTIONS,
} from "@/utils/constants/branding";
import { BlockStack, Divider, RangeSlider, Select, Text, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";

export function GeneralSettings({ behavior, open, onToggle, onBehaviorChange }) {
  const layout = behavior.layout ?? "carousel";
  const cardsPerRow = layout === "list" ? 1 : Number(behavior.cardsPerRow ?? 3);

  const handleLayoutChange = (value) => {
    const defaults = REVIEWS_WIDGET_LAYOUT_DEFAULTS[value] ?? REVIEWS_WIDGET_LAYOUT_DEFAULTS.carousel;
    onBehaviorChange("layout", value);
    onBehaviorChange("reviewsPerPage", defaults.reviewsPerPage);
    onBehaviorChange("cardsPerRow", defaults.cardsPerRow);
  };

  return (
    <CollapsibleSectionCard
      id="reviews-general-section"
      title="General"
      description="Set the widget title, layout, and review volume."
      open={open}
      onToggle={onToggle}
    >
      <BlockStack gap="400">
        <TextField
          label="Widget title"
          value={String(behavior.widgetTitle ?? "Customer Reviews")}
          onChange={(value) => onBehaviorChange("widgetTitle", value)}
          autoComplete="off"
        />

        <Divider borderColor="border-magic" borderWidth="050" />

        <BlockStack gap="300">
          <Text variant="headingSm" as="h3">
            Layouts
          </Text>
          <Select
            label="Layout type"
            options={REVIEWS_WIDGET_LAYOUT_OPTIONS}
            value={layout}
            onChange={handleLayoutChange}
          />
          <RangeSlider
            label={`Reviews per page: ${behavior.reviewsPerPage ?? REVIEWS_WIDGET_LAYOUT_DEFAULTS.carousel.reviewsPerPage}`}
            min={1}
            max={24}
            step={1}
            value={Number(behavior.reviewsPerPage ?? REVIEWS_WIDGET_LAYOUT_DEFAULTS.carousel.reviewsPerPage)}
            onChange={(value) => onBehaviorChange("reviewsPerPage", value)}
            output
          />
          <RangeSlider
            label={layout === "carousel" ? `Cards per view: ${cardsPerRow}` : `Cards per row: ${cardsPerRow}`}
            min={1}
            max={layout === "list" ? 1 : 4}
            step={1}
            value={cardsPerRow}
            onChange={(value) => onBehaviorChange("cardsPerRow", layout === "list" ? 1 : value)}
            disabled={layout === "list"}
            output
          />
        </BlockStack>

        <Divider borderColor="border-magic" borderWidth="050" />

        <BlockStack gap="300">
          <Text variant="headingSm" as="h3">
            Advanced
          </Text>
          <Select
            label="Default sort"
            options={REVIEWS_WIDGET_SORT_OPTIONS}
            value={String(behavior.defaultSort ?? "newest")}
            onChange={(value) => onBehaviorChange("defaultSort", value)}
          />
          <Select
            label="Default rating filter"
            options={REVIEWS_WIDGET_RATING_FILTER_OPTIONS}
            value={String(behavior.defaultRatingFilter ?? "")}
            onChange={(value) => onBehaviorChange("defaultRatingFilter", value)}
          />
        </BlockStack>
      </BlockStack>
    </CollapsibleSectionCard>
  );
}

GeneralSettings.propTypes = {
  behavior: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onBehaviorChange: PropTypes.func.isRequired,
};
