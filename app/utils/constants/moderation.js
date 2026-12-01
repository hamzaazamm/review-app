export const MODERATION_MODE_OPTIONS = [
    {
        label: "Auto-publish",
        value: "auto_publish",
        helpText: "Reviews are published immediately without admin review.",
    },
    {
        label: "Manual approval",
        value: "manual",
        helpText: "Every review must be approved by an admin before it goes live.",
    },
];

export const MIN_RATING_OPTIONS = [
    { label: "All ratings (1★ and above)", value: 1 },
    { label: "2★ and above", value: 2 },
    { label: "3★ and above", value: 3 },
    { label: "4★ and above", value: 4 },
    { label: "5★ only", value: 5 },
];

export const VALID_MODERATION_MODES = MODERATION_MODE_OPTIONS.map((o) => o.value);
