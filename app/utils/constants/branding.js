export const BRANDING_DEFAULTS = {
  starColor: "#f5a623",
  emptyStarColor: "#d8dde3",
  primaryColor: "#008060",
  textColor: "#1a1a1a",
  ratingTextColor: "#111827",
  countTextColor: "#1a1a1a",
  buttonTextColor: "#ffffff",
  inputBorderColor: "#d1d5db",
  bgColor: "#ffffff",
  borderColor: "#e1e3e5",
  borderRadius: 8,
};

export const STYLE_FIELDS = [
  "starColor",
  "emptyStarColor",
  "primaryColor",
  "textColor",
  "ratingTextColor",
  "countTextColor",
  "buttonTextColor",
  "inputBorderColor",
  "bgColor",
  "borderColor",
  "borderRadius",
];

export const WIDGET_STYLE_FIELDS = {
  "reviews-widget": ["starColor", "primaryColor", "textColor", "bgColor", "borderColor", "borderRadius"],
  "star-rating": ["starColor", "emptyStarColor", "textColor", "ratingTextColor", "countTextColor"],
  "write-a-review": ["primaryColor", "buttonTextColor", "textColor", "bgColor", "borderColor", "inputBorderColor", "starColor", "borderRadius"],
  "review-counter": ["starColor", "emptyStarColor", "textColor", "bgColor", "borderColor", "borderRadius"],
  "floating-review-tab": ["starColor", "bgColor", "textColor"],
};

export const STYLE_FIELD_LABELS = {
  starColor: "Star color",
  emptyStarColor: "Empty star color",
  primaryColor: "Button / accent color",
  textColor: "Review text color",
  ratingTextColor: "Rating number color",
  countTextColor: "Review count color",
  buttonTextColor: "Button text color",
  inputBorderColor: "Input border color",
  bgColor: "Background color",
  borderColor: "Border color",
  borderRadius: "Border radius (px)",
};

export const COLOR_FIELDS = [
  "starColor",
  "primaryColor",
  "textColor",
  "bgColor",
  "borderColor",
];

export const BRANDING_PRESETS = [
  {
    label: "Default",
    starColor: "#f5a623",
    primaryColor: "#008060",
    textColor: "#1a1a1a",
    bgColor: "#ffffff",
    borderColor: "#e1e3e5",
    borderRadius: 8,
  },
  {
    label: "Minimal",
    starColor: "#888888",
    primaryColor: "#111111",
    textColor: "#333333",
    bgColor: "#fafafa",
    borderColor: "#eeeeee",
    borderRadius: 4,
  },
  {
    label: "Bold",
    starColor: "#ff6b00",
    primaryColor: "#6200ea",
    textColor: "#0d0d0d",
    bgColor: "#ffffff",
    borderColor: "#d0d0d0",
    borderRadius: 12,
  },
  {
    label: "Warm",
    starColor: "#e8a838",
    primaryColor: "#c0392b",
    textColor: "#2c1810",
    bgColor: "#fdf6ec",
    borderColor: "#e8d5c4",
    borderRadius: 10,
  },
  {
    label: "Ocean",
    starColor: "#00b4d8",
    primaryColor: "#0077b6",
    textColor: "#03045e",
    bgColor: "#f0f9ff",
    borderColor: "#caf0f8",
    borderRadius: 10,
  },
  {
    label: "Forest",
    starColor: "#d4a017",
    primaryColor: "#2d6a4f",
    textColor: "#1b3a2d",
    bgColor: "#f4f9f4",
    borderColor: "#b7d9c3",
    borderRadius: 6,
  },
  {
    label: "Night",
    starColor: "#ffd700",
    primaryColor: "#7c3aed",
    textColor: "#e2e8f0",
    bgColor: "#0f172a",
    borderColor: "#1e293b",
    borderRadius: 8,
  },
  {
    label: "Elegant",
    starColor: "#c9a84c",
    primaryColor: "#1a1a2e",
    textColor: "#2d2d2d",
    bgColor: "#fafaf8",
    borderColor: "#e8e4df",
    borderRadius: 2,
  },
  {
    label: "Lavender",
    starColor: "#9c6fe4",
    primaryColor: "#7c3aed",
    textColor: "#2e1b4e",
    bgColor: "#faf5ff",
    borderColor: "#e9d5ff",
    borderRadius: 12,
  },
  {
    label: "Sunset",
    starColor: "#f97316",
    primaryColor: "#e11d48",
    textColor: "#1c0a00",
    bgColor: "#fff7ed",
    borderColor: "#fed7aa",
    borderRadius: 10,
  },
];

export const FONT_FAMILY_OPTIONS = [
  { value: "inherit", label: "Theme default" },
  { value: "system-ui, -apple-system, sans-serif", label: "System sans" },
  { value: "Georgia, serif", label: "Serif" },
  { value: "Inter, sans-serif", label: "Inter" },
];

// ── Floating tab modal color fields ──────────────────────────────────────────

export const FLOATING_TAB_MODAL_FIELDS = [
  "modalBgColor",
  "modalAccentColor",
  "modalTextColor",
  "writeReviewBtnBgColor",
  "writeReviewBtnTextColor",
];

export const FLOATING_TAB_MODAL_LABELS = {
  modalBgColor: "Background color",
  modalAccentColor: "Accent / bar color",
  modalTextColor: "Text color",
  writeReviewBtnBgColor: "Button background color",
  writeReviewBtnTextColor: "Button text color",
};

export const FLOATING_TAB_MODAL_DEFAULTS = {
  modalBgColor: "#ffffff",
  modalAccentColor: "#008060",
  modalTextColor: "#111827",
  writeReviewBtnBgColor: "",
  writeReviewBtnTextColor: "#ffffff",
};

// ── Floating tab UI choice constants (shared between settings components) ────

export const FLOATING_TAB_STYLE_CHOICES = [
  { value: "stars_rating", label: "Stars and average rating" },
  { value: "text_only", label: "Text only" },
  { value: "text_with_count", label: "Text with review count" },
  { value: "text_with_stars", label: "Text with stars" },
  { value: "stars_with_count", label: "Stars with count" },
];

export const FLOATING_TAB_TEXT_POSITION_CHOICES = [
  { value: "top", label: "Above stars" },
  { value: "bottom", label: "Below stars" },
];

export const FLOATING_TAB_VERTICAL_POSITION_OPTIONS = [
  { value: "top", label: "Top" },
  { value: "middle", label: "Middle" },
  { value: "bottom", label: "Bottom" },
];

export const FLOATING_TAB_THEME_CHOICES = [
  { value: "default", label: "Default tab colors" },
  { value: "custom", label: "Custom color" },
];

export const FLOATING_TAB_TEXT_STYLES = new Set([
  "text_only",
  "text_with_count",
  "text_with_stars",
  "stars_with_count",
]);

export const FLOATING_TAB_POSITION_STYLES = new Set(["text_with_stars", "stars_with_count"]);

export const FLOATING_TAB_POPUP_THEME_CHOICES = [
  { value: "default", label: "Default" },
  { value: "cards", label: "Cards" },
  { value: "align", label: "Align" },
  { value: "slider", label: "Slider" },
];

export const FLOATING_TAB_SHOW_ON_OPTIONS = [
  { value: "all", label: "All pages" },
  { value: "product", label: "Product pages only" },
  { value: "homepage", label: "Homepage only" },
];

export const FLOATING_TAB_WRITE_BTN_SIZE_OPTIONS = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
];

export const FLOATING_TAB_WRITE_BTN_POSITION_OPTIONS = [
  { value: "top", label: "Top of popup" },
  { value: "center", label: "Center" },
  { value: "bottom", label: "Bottom of popup" },
];

export const REVIEWS_WIDGET_LAYOUT_OPTIONS = [
  { value: "carousel", label: "Carousel" },
  { value: "grid", label: "Grid" },
  { value: "list", label: "List" },
];

export const REVIEWS_WIDGET_CARD_STYLE_OPTIONS = [
  { value: "cards", label: "Cards" },
  { value: "minimal", label: "Minimal" },
  { value: "bordered", label: "Bordered" },
];

export const REVIEWS_WIDGET_SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "highest", label: "Highest rated" },
  { value: "lowest", label: "Lowest rated" },
];

export const REVIEWS_WIDGET_RATING_FILTER_OPTIONS = [
  { value: "", label: "All ratings" },
  { value: "5", label: "5 stars" },
  { value: "4", label: "4 stars" },
  { value: "3", label: "3 stars" },
  { value: "2", label: "2 stars" },
  { value: "1", label: "1 star" },
];

// ── Reviews-widget field lists ────────────────────────────────────────────────

export const REVIEWS_WIDGET_SUMMARY_FIELDS = [
  ["showRatingSummary", "Show rating summary"],
  ["showRatingBreakdown", "Show rating breakdown"],
];

export const REVIEWS_WIDGET_CARD_FIELDS = [
  ["showReviewerName", "Show reviewer name"],
  ["showReviewTitle", "Show review title"],
  ["showReviewBody", "Show review body"],
  ["showDates", "Show review dates"],
  ["showVerified", "Show verified buyer badge"],
  ["showImages", "Show review images"],
  ["showPublicReply", "Show public replies"],
  ["showProductBadge", "Show product badge"],
];

export const REVIEWS_WIDGET_CONTROL_FIELDS = [
  ["showSearch", "Show search"],
  ["showFilters", "Show rating filters"],
  ["showSort", "Show sort"],
  ["showPagination", "Show pagination"],
];

export const REVIEWS_WIDGET_LAYOUT_DEFAULTS = {
  carousel: { reviewsPerPage: 10, cardsPerRow: 3 },
  grid: { reviewsPerPage: 6, cardsPerRow: 3 },
  list: { reviewsPerPage: 3, cardsPerRow: 1 },
};

export const REVIEWS_WIDGET_COLOR_FIELDS = WIDGET_STYLE_FIELDS["reviews-widget"].filter(
  (field) => field !== "borderRadius",
);

export const REVIEWS_WIDGET_STYLE_TABS = [
  { id: "layout", content: "Layout Styles" },
  { id: "colors", content: "Colors" },
  { id: "typography", content: "Typography" },
];

export const STAR_RATING_VISIBILITY_OPTIONS = [
  { value: "always", label: "Always show the widget" },
  { value: "hide_when_no_reviews", label: "Hide if product has no reviews" },
];

export const STAR_RATING_STAR_COUNT_OPTIONS = [
  { value: "3", label: "3 stars" },
  { value: "4", label: "4 stars" },
  { value: "5", label: "5 stars" },
];

export const STAR_RATING_ALIGNMENT_OPTIONS = [
  { value: "left", label: "Left" },
  { value: "center", label: "Center" },
  { value: "right", label: "Right" },
];

export const STAR_RATING_LAYOUT_OPTIONS = [
  { value: "inline", label: "Inline" },
  { value: "stacked", label: "Stacked" },
];

export const STAR_RATING_COUNT_FORMAT_OPTIONS = [
  { value: "short", label: "Review count with label" },
  { value: "parentheses", label: "Review count in parentheses" },
  { value: "compact", label: "Review count only" },
];

export const STAR_RATING_CLICK_BEHAVIOR_OPTIONS = [
  { value: "none", label: "None" },
  { value: "scroll_to_reviews", label: "Scroll to reviews" },
];
export const WRITE_REVIEW_MODAL_SIZE_OPTIONS = [
  { value: "compact", label: "Compact" },
  { value: "default", label: "Default" },
  { value: "wide", label: "Wide" },
  { value: "custom", label: "Custom width" },
];

export const WRITE_REVIEW_BUTTON_WIDTH_OPTIONS = [
  { value: "full", label: "Full width" },
  { value: "auto", label: "Auto width" },
];

export const WRITE_REVIEW_ALIGNMENT_OPTIONS = [
  { value: "left", label: "Left" },
  { value: "center", label: "Center" },
  { value: "right", label: "Right" },
];

export const WRITE_REVIEW_BUTTON_COLOR_FIELDS = ["primaryColor", "buttonTextColor"];
export const WRITE_REVIEW_MODAL_COLOR_FIELDS = ["textColor", "bgColor", "borderColor", "inputBorderColor", "starColor"];
export const REVIEW_COUNTER_LAYOUT_OPTIONS = [
  { value: "compact", label: "Compact" },
  { value: "badge", label: "Badge" },
  { value: "stacked", label: "Stacked" },
  { value: "inline", label: "Inline" },
];

export const REVIEW_COUNTER_VISIBILITY_OPTIONS = [
  { value: "always", label: "Always show the widget" },
  { value: "hide_when_no_reviews", label: "Hide if there are no reviews" },
];

export const REVIEW_COUNTER_COUNT_FORMAT_OPTIONS = [
  { value: "short", label: "Count with text" },
  { value: "based_on", label: "Based on count" },
  { value: "compact", label: "Count only" },
];

export const REVIEW_COUNTER_CLICK_BEHAVIOR_OPTIONS = [
  { value: "none", label: "None" },
  { value: "scroll_to_reviews", label: "Scroll to reviews" },
];

// ── Behavior defaults and field definitions ───────────────────────────────────

export const WIDGET_BEHAVIOR_DEFAULTS = {
  "reviews-widget": {
    widgetTitle: "Customer Reviews",
    layout: "carousel",
    fontFamily: "inherit",
    reviewsPerPage: 10,
    showRatingSummary: true,
    showRatingBreakdown: true,
    showSearch: true,
    showFilters: true,
    showSort: true,
    showPagination: true,
    showCarouselArrows: true,
    showReviewerName: true,
    showReviewTitle: true,
    showReviewBody: true,
    showDates: true,
    showVerified: true,
    showImages: true,
    showPublicReply: true,
    showProductBadge: true,
    emptyStateMessage: "No reviews yet.",
    cardStyle: "cards",
    cardsPerRow: 3,
    cardSpacing: 20,
    defaultSort: "newest",
    defaultRatingFilter: "",
  },
  "star-rating": {
    visibilityMode: "hide_when_no_reviews",
    starCount: 5,
    showRatingValue: true,
    starSize: 18,
    countSize: 13,
    showCount: true,
    countFormat: "short",
    alignment: "left",
    layout: "inline",
    gap: 6,
    emptyStateText: "No reviews yet",
    clickBehavior: "none",
  },
  "write-a-review": {
    buttonText: "Write a Review",
    modalTitle: "Write a Review",
    submitButtonText: "Submit Review",
    cancelButtonText: "Cancel",
    successMessage: "Thank you! Your review has been submitted.",
    showSuccessMessage: false,
    successBgColor: "#f0fdf4",
    successTextColor: "#166534",
    successFontSize: 13,
    errorMessage: "Something went wrong. Please try again.",
    showErrorMessage: false,
    errorBgColor: "#fef2f2",
    errorTextColor: "#991b1b",
    errorFontSize: 13,
    showTitle: true,
    requireTitle: false,
    showVideoUrl: false,
    allowImages: false,
    maxImages: 5,
    minReviewLength: 1,
    requireConsent: false,
    consentText: "I confirm this review is based on my own experience.",
    enableHoneypot: false,
    autoCloseOnSuccess: true,
    autoCloseDelay: 2000,
    modalSize: "default",
    modalCustomWidth: 560,
    buttonWidth: "full",
    buttonAlignment: "center",
    buttonMarginLeft: 0,
    buttonMarginRight: 0,
  },
  "review-counter": {
    widgetTitle: "Loved by customers",
    showWidgetTitle: true,
    layout: "compact",
    visibilityMode: "always",
    ratingFontSize: 28,
    summaryFontSize: 14,
    paddingVertical: 16,
    alignment: "center",
    fontFamily: "inherit",
    starSize: 24,
    showRatingNumber: true,
    showStars: true,
    showReviewCount: true,
    showCheckIcon: true,
    showSummaryText: true,
    countFormat: "based_on",
    emptyStateText: "No reviews yet.",
    clickBehavior: "none",
  },
  "floating-review-tab": {
    tabStyle: "stars_rating",
    tabText: "Reviews",
    tabTextPosition: "bottom",
    tabTextSize: 10,
    tabTheme: "default",
    showOn: "all",
    positionVertical: "middle",
    popupTheme: "default",
    widgetTitle: "Customer Reviews",
    writeReviewButtonText: "Write a Store Review",
    limitReviews: true,
    reviewsPerPage: 20,
    hideOnMobile: false,
    showDates: true,
    showName: true,
    showDescription: true,
    showPublicReply: true,
    showImages: true,
    showSearch: true,
    showFilters: true,
    showSort: true,
    showPagination: true,
    nameFontSize: 15,
    dateFontSize: 12,
    titleFontSize: 14,
    commentFontSize: 13,
    popupStarSize: 14,
    showWriteReviewButton: true,
    writeReviewBtnSize: "medium",
    writeReviewBtnPosition: "bottom",
    overridePopupColors: false,
    popupWidth: 540,
  },
};

export const WIDGET_BEHAVIOR_FIELDS = {
  "reviews-widget": [
    { key: "widgetTitle", label: "Widget title", type: "text" },
    { key: "layout", label: "Layout", type: "select", options: REVIEWS_WIDGET_LAYOUT_OPTIONS },
    { key: "defaultSort", label: "Default sort", type: "select", options: REVIEWS_WIDGET_SORT_OPTIONS },
    { key: "defaultRatingFilter", label: "Default rating filter", type: "select", options: REVIEWS_WIDGET_RATING_FILTER_OPTIONS },
    { key: "fontFamily", label: "Font family", type: "select", options: FONT_FAMILY_OPTIONS },
    {
      key: "reviewsPerPage",
      label: "Reviews per page",
      type: "range",
      min: 1,
      max: 24,
      step: 1,
    },
    { key: "showRatingSummary", label: "Show rating summary", type: "boolean" },
    { key: "showRatingBreakdown", label: "Show rating breakdown", type: "boolean" },
    { key: "showSearch", label: "Show search", type: "boolean" },
    { key: "showFilters", label: "Show rating filters", type: "boolean" },
    { key: "showSort", label: "Show sort", type: "boolean" },
    { key: "showPagination", label: "Show pagination", type: "boolean" },
    { key: "showCarouselArrows", label: "Show carousel arrows", type: "boolean" },
    { key: "showReviewerName", label: "Show reviewer name", type: "boolean" },
    { key: "showReviewTitle", label: "Show review title", type: "boolean" },
    { key: "showReviewBody", label: "Show review body", type: "boolean" },
    { key: "showDates", label: "Show review dates", type: "boolean" },
    { key: "showVerified", label: "Show verified buyer badge", type: "boolean" },
    { key: "showImages", label: "Show review images", type: "boolean" },
    { key: "showPublicReply", label: "Show public replies", type: "boolean" },
    { key: "showProductBadge", label: "Show product badge", type: "boolean" },
    { key: "emptyStateMessage", label: "Empty state message", type: "text" },
    { key: "cardStyle", label: "Card style", type: "select", options: REVIEWS_WIDGET_CARD_STYLE_OPTIONS },
    { key: "cardsPerRow", label: "Cards per row", type: "range", min: 1, max: 4, step: 1 },
    { key: "cardSpacing", label: "Card spacing (px)", type: "range", min: 8, max: 40, step: 2 },
  ],
  "star-rating": [
    { key: "visibilityMode", label: "Visibility", type: "select", options: STAR_RATING_VISIBILITY_OPTIONS },
    { key: "starCount", label: "Number of stars", type: "select", options: STAR_RATING_STAR_COUNT_OPTIONS },
    { key: "showRatingValue", label: "Show rating number", type: "boolean" },
    { key: "starSize", label: "Star size (px)", type: "range", min: 12, max: 32, step: 2 },
    { key: "countSize", label: "Count text size (px)", type: "range", min: 10, max: 20, step: 1 },
    { key: "showCount", label: "Show review count", type: "boolean" },
    { key: "countFormat", label: "Count format", type: "select", options: STAR_RATING_COUNT_FORMAT_OPTIONS },
    { key: "alignment", label: "Alignment", type: "select", options: STAR_RATING_ALIGNMENT_OPTIONS },
    { key: "layout", label: "Layout", type: "select", options: STAR_RATING_LAYOUT_OPTIONS },
    { key: "gap", label: "Spacing (px)", type: "range", min: 0, max: 24, step: 1 },
    { key: "emptyStateText", label: "Empty state text", type: "text" },
    { key: "clickBehavior", label: "Click behavior", type: "select", options: STAR_RATING_CLICK_BEHAVIOR_OPTIONS },
  ],
  "write-a-review": [
    { key: "buttonText", label: "Button text", type: "text" },
    { key: "modalTitle", label: "Modal title", type: "text" },
    { key: "submitButtonText", label: "Submit button text", type: "text" },
    { key: "cancelButtonText", label: "Cancel button text", type: "text" },
    { key: "successMessage", label: "Success message", type: "text" },
    { key: "errorMessage", label: "Error message", type: "text" },
    { key: "showTitle", label: "Show review title", type: "boolean" },
    { key: "requireTitle", label: "Require review title", type: "boolean" },
    { key: "showVideoUrl", label: "Show video URL", type: "boolean" },
    { key: "allowImages", label: "Allow image upload", type: "boolean" },
    { key: "maxImages", label: "Maximum images", type: "range", min: 1, max: 5, step: 1 },
    { key: "minReviewLength", label: "Minimum review length", type: "range", min: 1, max: 500, step: 1 },
    { key: "requireConsent", label: "Require consent checkbox", type: "boolean" },
    { key: "consentText", label: "Consent text", type: "text" },
    { key: "enableHoneypot", label: "Enable spam honeypot", type: "boolean" },
    { key: "autoCloseOnSuccess", label: "Auto-close after success", type: "boolean" },
    { key: "autoCloseDelay", label: "Auto-close delay", type: "range", min: 500, max: 10000, step: 500 },
    { key: "modalSize", label: "Modal size", type: "select", options: WRITE_REVIEW_MODAL_SIZE_OPTIONS },
    { key: "modalCustomWidth", label: "Custom modal width", type: "range", min: 320, max: 900, step: 20 },
    { key: "buttonWidth", label: "Button width", type: "select", options: WRITE_REVIEW_BUTTON_WIDTH_OPTIONS },
    { key: "buttonAlignment", label: "Button alignment", type: "select", options: WRITE_REVIEW_ALIGNMENT_OPTIONS },
    { key: "buttonMarginLeft", label: "Button left margin", type: "range", min: 0, max: 120, step: 4 },
    { key: "buttonMarginRight", label: "Button right margin", type: "range", min: 0, max: 120, step: 4 },
    { key: "showSuccessMessage", label: "Show success message (preview)", type: "boolean" },
    { key: "showErrorMessage", label: "Show error message (preview)", type: "boolean" },
    { key: "successBgColor", label: "Success background color", type: "text" },
    { key: "successTextColor", label: "Success text color", type: "text" },
    { key: "successFontSize", label: "Success font size", type: "range", min: 10, max: 20, step: 1 },
    { key: "errorBgColor", label: "Error background color", type: "text" },
    { key: "errorTextColor", label: "Error text color", type: "text" },
    { key: "errorFontSize", label: "Error font size", type: "range", min: 10, max: 20, step: 1 },
  ],
  "review-counter": [
    { key: "widgetTitle", label: "Widget title", type: "text" },
    { key: "showWidgetTitle", label: "Show widget title", type: "boolean" },
    { key: "layout", label: "Layout", type: "select", options: REVIEW_COUNTER_LAYOUT_OPTIONS },
    { key: "visibilityMode", label: "Visibility", type: "select", options: REVIEW_COUNTER_VISIBILITY_OPTIONS },
    { key: "ratingFontSize", label: "Rating number size (px)", type: "range", min: 16, max: 48, step: 2 },
    { key: "summaryFontSize", label: "Summary text size (px)", type: "range", min: 11, max: 20, step: 1 },
    { key: "paddingVertical", label: "Vertical padding (px)", type: "range", min: 0, max: 60, step: 4 },
    {
      key: "alignment",
      label: "Alignment",
      type: "select",
      options: [
        { value: "left", label: "Left" },
        { value: "center", label: "Center" },
        { value: "right", label: "Right" },
      ],
    },
    { key: "fontFamily", label: "Font family", type: "select", options: FONT_FAMILY_OPTIONS },
    { key: "starSize", label: "Star size (px)", type: "range", min: 12, max: 40, step: 2 },
    { key: "showRatingNumber", label: "Show rating number", type: "boolean" },
    { key: "showStars", label: "Show stars", type: "boolean" },
    { key: "showReviewCount", label: "Show review count", type: "boolean" },
    { key: "showCheckIcon", label: "Show check icon", type: "boolean" },
    { key: "showSummaryText", label: "Show summary text", type: "boolean" },
    { key: "countFormat", label: "Count format", type: "select", options: REVIEW_COUNTER_COUNT_FORMAT_OPTIONS },
    { key: "emptyStateText", label: "Empty state text", type: "text" },
    { key: "clickBehavior", label: "Click behavior", type: "select", options: REVIEW_COUNTER_CLICK_BEHAVIOR_OPTIONS },
  ],
  "floating-review-tab": [
    { key: "tabStyle", label: "Tab style", type: "choice" },
    { key: "tabText", label: "Tab label text", type: "text" },
    { key: "tabTextPosition", label: "Text position", type: "choice" },
    { key: "tabTextSize", label: "Tab text size (px)", type: "range", min: 8, max: 16, step: 1 },
    { key: "tabTheme", label: "Widget theme", type: "choice" },
    { key: "showOn", label: "Show on", type: "select", options: FLOATING_TAB_SHOW_ON_OPTIONS },
    { key: "positionVertical", label: "Vertical position", type: "select", options: FLOATING_TAB_VERTICAL_POSITION_OPTIONS },
    { key: "popupTheme", label: "Popup theme", type: "choice" },
    { key: "widgetTitle", label: "Store reviews title", type: "text" },
    { key: "writeReviewButtonText", label: "Write a store review button text", type: "text" },
    { key: "limitReviews", label: "Limit reviews shown", type: "boolean" },
    { key: "reviewsPerPage", label: "Reviews to show", type: "range", min: 1, max: 1000, step: 1 },
    { key: "hideOnMobile", label: "Hide on mobile and tablet", type: "boolean" },
    { key: "showDates", label: "Show review date", type: "boolean" },
    { key: "showName", label: "Show reviewer name", type: "boolean" },
    { key: "showDescription", label: "Show review comment", type: "boolean" },
    { key: "showPublicReply", label: "Show public replies", type: "boolean" },
    { key: "showImages", label: "Show review images", type: "boolean" },
    { key: "showSearch", label: "Show search bar", type: "boolean" },
    { key: "showFilters", label: "Show filter button", type: "boolean" },
    { key: "showSort", label: "Show sort dropdown", type: "boolean" },
    { key: "showPagination", label: "Show pagination", type: "boolean" },
    { key: "nameFontSize", label: "Reviewer name size (px)", type: "range", min: 10, max: 20, step: 1 },
    { key: "dateFontSize", label: "Date size (px)", type: "range", min: 10, max: 16, step: 1 },
    { key: "titleFontSize", label: "Review title size (px)", type: "range", min: 12, max: 20, step: 1 },
    { key: "commentFontSize", label: "Comment text size (px)", type: "range", min: 10, max: 18, step: 1 },
    { key: "popupStarSize", label: "Star size (px)", type: "range", min: 10, max: 20, step: 1 },
    { key: "showWriteReviewButton", label: "Show write a review button", type: "boolean" },
    { key: "writeReviewBtnSize", label: "Button size", type: "select", options: FLOATING_TAB_WRITE_BTN_SIZE_OPTIONS },
    { key: "writeReviewBtnPosition", label: "Button position", type: "select", options: FLOATING_TAB_WRITE_BTN_POSITION_OPTIONS },
    { key: "overridePopupColors", label: "Override popup colors", type: "boolean" },
    { key: "popupWidth", label: "Popup width (px)", type: "range", min: 320, max: 1000, step: 20 },
  ],
};


