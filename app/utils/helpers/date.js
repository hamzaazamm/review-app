export function formatDate(iso) {
    if (!iso) return "-";
    return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function formatDateTime(iso) {
    if (!iso) return "-";
    return new Date(iso).toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}

export function presetToDateRange(preset) {
    const now = new Date();
    const startOf = (d) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    if (preset === "today") {
        return { dateFrom: startOf(now).toISOString(), dateTo: null };
    }
    if (preset === "yesterday") {
        const d = new Date(now);
        d.setUTCDate(d.getUTCDate() - 1);
        return {
            dateFrom: startOf(d).toISOString(),
            dateTo: new Date(startOf(d).getTime() + 86399999).toISOString(),
        };
    }
    if (preset === "7d") return { dateFrom: new Date(now - 7 * 86400000).toISOString(), dateTo: null };
    if (preset === "30d") return { dateFrom: new Date(now - 30 * 86400000).toISOString(), dateTo: null };
    if (preset === "90d") return { dateFrom: new Date(now - 90 * 86400000).toISOString(), dateTo: null };
    if (preset === "12m") return { dateFrom: new Date(now - 365 * 86400000).toISOString(), dateTo: null };
    return { dateFrom: null, dateTo: null };
}
