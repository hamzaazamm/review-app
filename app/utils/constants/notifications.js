export const NOTIFICATION_INTENTS = {
    SAVE: "save",
};

export const NOTIF_THRESHOLD_OPTIONS = [
    { label: "No review is negative", value: "none" },
    { label: "All reviews are negative", value: "all" },
    { label: "Less than 4 stars (1★, 2★, 3★)", value: "lt4" },
    { label: "Less than 3 stars (1★, 2★)", value: "lt3" },
    { label: "Less than 2 stars (1★ only)", value: "lt2" },
];

export const NOTIF_THRESHOLD_SHORT = {
    all: "All reviews",
    lt4: "< 4 stars",
    lt3: "< 3 stars",
    lt2: "< 2 stars",
};

export const NOTIF_DEFAULTS = {
    email1: "",
    email2: "",
    email3: "",
    notifNewReview: true,
    notifCopyToCustomerEmail: false,
    notifNegativeThreshold: "none",
    notifNegativeAltEnabled: false,
    negativeEmail1: "",
    negativeEmail2: "",
    negativeEmail3: "",
};
