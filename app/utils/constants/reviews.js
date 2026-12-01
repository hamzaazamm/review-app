export const INTENT_TO_STATUS = {
    approve: "published",
    reject: "rejected",
    spam: "spam",
    archive: "archived",
    restore: "pending",
};

export const BULK_INTENT_TO_STATUS = {
    bulk_approve: "published",
    bulk_reject: "rejected",
    bulk_spam: "spam",
    bulk_archive: "archived",
};

export const ALLOWED_STATUSES = ["published", "pending", "rejected", "spam", "archived"];

export const REJECT_REASONS = [
    { label: "Fake review", value: "fake" },
    { label: "Spam / bot", value: "spam" },
    { label: "Duplicate", value: "duplicate" },
    { label: "Inappropriate language", value: "inappropriate_language" },
    { label: "Unrelated to product", value: "unrelated_to_product" },
    { label: "Legal reasons", value: "legal_reasons" },
    { label: "Other", value: "other" },
];

export const REVIEW_SOURCES = {
    ORGANIC: "organic",
    REQUEST: "request",
};

export const STORE_REVIEW_PRODUCT_ID = "spark-store-reviews";
export const STORE_REVIEW_PRODUCT_TITLE = "Store review";

export const TAB_FILTER_MAP = {
    0: "all",
    1: "pending",
    2: "published",
    3: "rejected",
    4: "spam",
    5: "archived",
};

export const REVIEW_SORT_OPTIONS = [
    { label: "Newest", value: "date desc" },
    { label: "Oldest", value: "date asc" },
    { label: "Highest rating", value: "rating desc" },
    { label: "Lowest rating", value: "rating asc" },
];

export const REVIEW_RATING_FILTER_OPTIONS = [
    { label: "5 stars", value: "5" },
    { label: "4 stars", value: "4" },
    { label: "3 stars", value: "3" },
    { label: "2 stars", value: "2" },
    { label: "1 star", value: "1" },
];

export const REVIEW_BOOLEAN_FILTER_OPTIONS = [
    { label: "Yes", value: "true" },
    { label: "No", value: "false" },
];

export const REVIEW_SOURCE_FILTER_OPTIONS = [
    { label: "Organic", value: "organic" },
    { label: "Request", value: "request" },
    { label: "Import", value: "import" },
];

export const DETAIL_INTENT_TOAST = {
    approve: "Review approved",
    reject: "Review rejected",
    spam: "Review marked as spam",
    archive: "Review archived",
    restore: "Review restored to pending",
    public_reply: "Reply saved",
    private_note: "Note saved",
    edit: "Review updated",
};

export const RATING_OPTIONS = [
    { label: "5 - Excellent", value: "5" },
    { label: "4 - Good", value: "4" },
    { label: "3 - Average", value: "3" },
    { label: "2 - Poor", value: "2" },
    { label: "1 - Terrible", value: "1" },
];

export const DATE_PRESET_OPTIONS = [
    { label: "All time", value: "all" },
    { label: "Today", value: "today" },
    { label: "Yesterday", value: "yesterday" },
    { label: "Last 7 days", value: "7d" },
    { label: "Last 30 days", value: "30d" },
    { label: "Last 90 days", value: "90d" },
    { label: "Last 12 months", value: "12m" },
    { label: "Custom", value: "custom" },
];

export const REVIEW_STATUS_FILTER_OPTIONS = [
    { label: "All", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Published", value: "published" },
    { label: "Rejected", value: "rejected" },
    { label: "Spam", value: "spam" },
    { label: "Archived", value: "archived" },
];

export const REVIEW_TYPE_FILTER_OPTIONS = [
    { label: "Rating only", value: "rating_only" },
    { label: "With replies", value: "with_replies" },
    { label: "Without replies", value: "without_replies" },
    { label: "Includes pictures", value: "has_photos" },
    { label: "Includes videos", value: "has_video" },
    { label: "Verified reviews", value: "verified" },
    { label: "Not verified", value: "not_verified" },
    { label: "With personal information", value: "has_email" },
];

export const REVIEW_STATUS_CYCLE = {
  pending: "published",
  published: "rejected",
  rejected: "published",
};

export const REVIEWS_INTENT_TOAST = {
    bulk_approve: "published",
    bulk_reject: "rejected",
    bulk_spam: "marked as spam",
    bulk_archive: "archived",
    bulk_delete: "deleted",
    bulk_export: "exported",
};

export const REVIEWS_FILTER_KEYS = [
    "statusFilter", "rating", "type", "verified",
    "media", "reply", "source", "datePreset", "dateFrom", "dateTo",
];
