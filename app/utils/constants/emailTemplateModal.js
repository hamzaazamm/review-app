export const EMAIL_TEMPLATE_MODAL_TABS = [
    { type: "review_request", label: "Classic",  defaultName: "Classic",  isDefault: true },
    { type: "reminder",       label: "Warm",     defaultName: "Warm" },
    { type: "reminder_2",     label: "Modern",   defaultName: "Modern" },
    { type: "reminder_3",     label: "Minimal",  defaultName: "Minimal" },
];

export const TEMPLATE_MODES = {
    VARIANTS: "variants",
    REMINDERS: "reminders",
};

export const TEMPLATE_MODE_OPTIONS = [
    { value: TEMPLATE_MODES.VARIANTS, label: "Template Variants" },
    { value: TEMPLATE_MODES.REMINDERS, label: "Reminders" },
];

// Tabs shown in Reminders mode — only the initial request + the one reminder that actually sends
export const REMINDER_MODE_TABS = [
    { type: "review_request", label: "Review Request", defaultName: "Review Request", isDefault: true },
    { type: "reminder",       label: "First Reminder", defaultName: "First Reminder" },
];

export const EMAIL_REVIEW_TYPE_OPTIONS = [
    { label: "Product review only", value: "product" },
    { label: "Shop review only", value: "shop" },
    { label: "Both product and shop review", value: "both" },
];

export const EMAIL_REVIEW_TRIGGER_OPTIONS = [
    { label: "Stars", value: "stars" },
    { label: "Net Promoter Score", value: "nps" },
    { label: "Both", value: "both" },
];

export const EMAIL_TEMPLATE_PREVIEW_MODES = {
    DESKTOP: "desktop",
    MOBILE: "mobile",
};

export const EMAIL_TEMPLATE_DELAY_DAYS = 7;

export const EMAIL_TEMPLATE_HEADLINE_DEFAULTS = {
    review_request: "Help shoppers choose with confidence",
    reminder: "Show how it looks in real life",
    reminder_2: "Review what arrived",
    reminder_3: "One honest review goes a long way",
};

export const EMAIL_TEMPLATE_MESSAGE_DEFAULTS = {
    review_request: "Share a detailed review about your product.",
    reminder: "Your review can include the details other customers cannot see from a product page.",
    reminder_2: "A quick review goes a long way for other shoppers.",
    reminder_3: "One last chance to share your thoughts — it only takes a minute.",
};

export const EMAIL_HEADLINE_PRESETS = [
    { label: "— Choose a preset headline —", value: "" },
    { label: "How was your {{shop_name}} order?", value: "How was your {{shop_name}} order?" },
    { label: "{{customer_name}}, share your experience!", value: "{{customer_name}}, share your experience!" },
    { label: "We'd love to hear what you thought", value: "We'd love to hear what you thought" },
    { label: "Your honest review helps other shoppers", value: "Your honest review helps other shoppers" },
    { label: "Still thinking about it, {{customer_name}}?", value: "Still thinking about it, {{customer_name}}?" },
    { label: "One last thing — how was {{products}}?", value: "One last thing — how was {{products}}?" },
];

export const EMAIL_CTA_WIDTH_OPTIONS = [
    { label: "Auto (fits text)", value: "auto" },
    { label: "Full width", value: "full" },
];

export const EMAIL_TEMPLATE_MODAL_DEFAULTS = {
    isActive: true,
    reviewType: "product",
    reviewTrigger: "stars",
    showStarsHelpText: true,
    isFavorite: false,
    accentColor: "#000000",
    starColor: "#f59e0b",
    ctaText: "Write a Review",
    starCount: 5,
    headlineText: "",
    messageText: "",
    showProductImage: true,
    showProductVariant: true,
    showOrderNumber: true,
    buttonRadius: 10,
    ctaButtonWidth: "auto",
    preheaderText: "",
};

export const EMAIL_TEMPLATE_STAR_COUNT_OPTIONS = [3, 4, 5, 6, 7].map((value) => ({
    label: `${value} stars`,
    value: String(value),
}));

export const EMAIL_TEMPLATE_BUTTON_RADIUS_OPTIONS = [
    { label: "Square", value: "0" },
    { label: "Soft", value: "8" },
    { label: "Classic", value: "10" },
    { label: "Rounded", value: "16" },
    { label: "Pill", value: "999" },
];

export const EMAIL_TEMPLATE_SAMPLE_VARIABLES = {
    customer_name: "Alex",
    shop_name: "Your Store",
    order_name: "#1001",
    product_name: "Everyday Canvas Tote",
    product_variant: "Natural / Large",
    product_image_url:
        "https://cdn.shopify.com/s/files/1/0533/2089/files/placeholder-images-image_large.png",
    products: "Everyday Canvas Tote",
    review_link: "#",
    coupon_code: "THANKS10",
    coupon_discount: "10%",
};
