export const METAFIELD_NAMESPACES = {
    APP_REVIEWS: "$app:spark-reviews",
    STANDARD_REVIEWS: "reviews",
};

export const METAFIELD_KEYS = {
    STATUS: "status",
    RATING: "rating",
    RATING_COUNT: "rating_count",
    WIDGET_STYLES_REVIEWS_WIDGET: "widget_styles_reviews_widget",
    WIDGET_STYLES_STAR_RATING: "widget_styles_star_rating",
    WIDGET_STYLES_WRITE_A_REVIEW: "widget_styles_write_a_review",
    WIDGET_STYLES_REVIEW_COUNTER: "widget_styles_review_counter",
    WIDGET_STYLES_FLOATING_REVIEW_TAB: "widget_styles_floating_review_tab",
    WIDGET_BEHAVIOR_REVIEWS_WIDGET: "widget_behavior_reviews_widget",
    WIDGET_BEHAVIOR_STAR_RATING: "widget_behavior_star_rating",
    WIDGET_BEHAVIOR_WRITE_A_REVIEW: "widget_behavior_write_a_review",
    WIDGET_BEHAVIOR_REVIEW_COUNTER: "widget_behavior_review_counter",
    WIDGET_BEHAVIOR_FLOATING_REVIEW_TAB: "widget_behavior_floating_review_tab",
};

export const WIDGET_STYLE_KEY_MAP = {
    "reviews-widget": METAFIELD_KEYS.WIDGET_STYLES_REVIEWS_WIDGET,
    "star-rating": METAFIELD_KEYS.WIDGET_STYLES_STAR_RATING,
    "write-a-review": METAFIELD_KEYS.WIDGET_STYLES_WRITE_A_REVIEW,
    "review-counter": METAFIELD_KEYS.WIDGET_STYLES_REVIEW_COUNTER,
    "floating-review-tab": METAFIELD_KEYS.WIDGET_STYLES_FLOATING_REVIEW_TAB,
};

export const WIDGET_BEHAVIOR_KEY_MAP = {
    "reviews-widget": METAFIELD_KEYS.WIDGET_BEHAVIOR_REVIEWS_WIDGET,
    "star-rating": METAFIELD_KEYS.WIDGET_BEHAVIOR_STAR_RATING,
    "write-a-review": METAFIELD_KEYS.WIDGET_BEHAVIOR_WRITE_A_REVIEW,
    "review-counter": METAFIELD_KEYS.WIDGET_BEHAVIOR_REVIEW_COUNTER,
    "floating-review-tab": METAFIELD_KEYS.WIDGET_BEHAVIOR_FLOATING_REVIEW_TAB,
};

export const METAFIELD_TYPES = {
    SINGLE_LINE_TEXT: "single_line_text_field",
    RATING: "rating",
    NUMBER_INTEGER: "number_integer",
};

export const STANDARD_DEFINITION_GIDS = [
    "gid://shopify/StandardMetafieldDefinitionTemplate/6",
    "gid://shopify/StandardMetafieldDefinitionTemplate/7",
];

export const GID_PREFIXES = {
    PRODUCT: "gid://shopify/Product/",
};
