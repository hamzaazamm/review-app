export const SOURCE_LABELS = {
    organic: "Organic (direct)",
    request: "Review request",
    email: "Email request",
    import: "CSV import",
};

export const RATING_TONES = {
    5: "success",
    4: "success",
    3: "highlight",
    2: "highlight",
    1: "critical",
};

export const RATING_PROGRESS_COLORS = {
    5: "var(--p-color-bg-fill-success)",
    4: "#b7dd29",
    3: "#ffe234",
    2: "#ffa534",
    1: "#ff4545",
};

export const STATUS_PROGRESS_COLORS = {
    success: {
        fill: "var(--p-color-bg-fill-success)",
        track: "var(--p-color-bg-fill-success-secondary)",
    },
    warning: {
        fill: "var(--p-color-bg-fill-warning)",
        track: "var(--p-color-bg-surface-warning)",
    },
    attention: {
        fill: "var(--p-color-bg-fill-caution)",
        track: "var(--p-color-bg-surface-caution)",
    },
    critical: {
        fill: "var(--p-color-bg-fill-critical)",
        track: "var(--p-color-bg-fill-critical-secondary)",
    },
};

export const TREND_CONFIG = {
    up: { tone: "success", label: "Up" },
    down: { tone: "critical", label: "Down" },
    flat: { tone: "subdued", label: "No change" },
};

export const KPI_CARDS = [
    { key: "total", label: "Total Reviews", suffix: null, tone: "base" },
    { key: "published", label: "Published", suffix: null, tone: "success" },
    { key: "pending", label: "Pending Approval", suffix: null, tone: "caution" },
    { key: "averageRating", label: "Average Rating", suffix: "/ 5", tone: "base" },
    { key: "responseRate", label: "Response Rate", suffix: "%", tone: "base" },
    { key: "verifiedPct", label: "Verified Buyers", suffix: "%", tone: "base" },
];

export const ANALYTICS_DATE_PRESETS = [
    { label: "All time", value: "all" },
    { label: "Last 7 days", value: "7d" },
    { label: "Last 30 days", value: "30d" },
    { label: "Last 90 days", value: "90d" },
    { label: "Last 12 months", value: "12m" },
];

export const ANALYTICS_DATE_LABELS = {
    all: "All time",
    "7d": "Last 7 days",
    "30d": "Last 30 days",
    "90d": "Last 90 days",
    "12m": "Last 12 months",
};

export const ANALYTICS_DRILLDOWN_KEYS = new Set(["total", "published", "pending"]);

export const EMPTY_ANALYTICS_DATA = {
    kpi: { total: 0, published: 0, pending: 0, averageRating: 0, responseRate: 0, verifiedPct: 0 },
    byStatus: { published: 0, pending: 0, rejected: 0, spam: 0, archived: 0 },
    ratingDistribution: [5, 4, 3, 2, 1].map((star) => ({ star, count: 0 })),
    topProducts: [],
    sourceBreakdown: { organic: 0, request: 0, email: 0, import: 0 },
    recentActivity: {
        current: 0,
        previous: 0,
        delta: 0,
        currentLabel: "Last 7 days",
        previousLabel: "Prior 7 days",
        showTrend: false,
    },
    requestFunnel: { sent: 0, viewed: 0, clicked: 0, reviewed: 0 },
};
