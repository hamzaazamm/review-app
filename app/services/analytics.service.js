import db from "@/db.server";

const EMPTY_DIST = [5, 4, 3, 2, 1].map((star) => ({ star, count: 0 }));
const EMPTY_SRC = { organic: 0, request: 0, email: 0, import: 0 };
const STATUS_KEYS = ["published", "pending", "rejected", "spam", "archived"];

function parseBoundary(value, fallback = null) {
    if (!value) return fallback;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? fallback : date;
}

function buildDateWhere(filters = {}) {
    const from = parseBoundary(filters.dateFrom);
    const to = parseBoundary(filters.dateTo);
    if (!from && !to) return {};
    return {
        createdAt: {
            ...(from ? { gte: from } : {}),
            ...(to ? { lte: to } : {}),
        },
    };
}

function buildAnalyticsWhere(shopDomain, filters = {}) {
    return { shopDomain, ...buildDateWhere(filters) };
}

function getPreviousPeriod(filters = {}) {
    const from = parseBoundary(filters.dateFrom);
    if (!from) return null;

    const to = parseBoundary(filters.dateTo, new Date());
    const duration = Math.max(1, to.getTime() - from.getTime());
    const previousTo = new Date(from.getTime() - 1);
    const previousFrom = new Date(previousTo.getTime() - duration);

    return { dateFrom: previousFrom.toISOString(), dateTo: previousTo.toISOString() };
}

function normalizeStatusMap(grouped) {
    const map = Object.fromEntries(grouped.map((g) => [g.status, g._count.status]));
    return STATUS_KEYS.reduce((acc, key) => ({ ...acc, [key]: map[key] ?? 0 }), {});
}

async function getRatingDistribution(shopDomain, filters = {}) {
    const grouped = await db.review.groupBy({
        by: ["rating"],
        where: { ...buildAnalyticsWhere(shopDomain, filters), rating: { not: null } },
        _count: { rating: true },
        orderBy: { rating: "desc" },
    });
    const map = Object.fromEntries(grouped.map((g) => [g.rating, g._count.rating]));
    return [5, 4, 3, 2, 1].map((star) => ({ star, count: map[star] ?? 0 }));
}

async function getTopProducts(shopDomain, filters = {}, limit = 5) {
    const grouped = await db.review.groupBy({
        by: ["productId"],
        where: buildAnalyticsWhere(shopDomain, filters),
        _count: { id: true },
        _avg: { rating: true },
        _max: { productTitle: true },
        orderBy: { _count: { id: "desc" } },
        take: limit,
    });

    return grouped.map((g) => ({
        productId: g.productId,
        productTitle: g._max.productTitle ?? g.productId,
        reviewCount: g._count.id,
        avgRating: g._avg.rating ? Math.round(g._avg.rating * 10) / 10 : 0,
    }));
}

async function getSourceBreakdown(shopDomain, filters = {}) {
    const baseWhere = buildAnalyticsWhere(shopDomain, filters);
    const [organic, request, email, imported] = await Promise.all([
        db.review.count({ where: { ...baseWhere, source: "organic", importedFrom: null } }),
        db.review.count({ where: { ...baseWhere, source: "request" } }),
        db.review.count({ where: { ...baseWhere, source: "email" } }),
        db.review.count({ where: { ...baseWhere, OR: [{ source: "import" }, { importedFrom: { not: null } }] } }),
    ]);

    return { organic, request, email, import: imported };
}

async function getRecentActivityCounts(shopDomain, filters = {}) {
    const previousPeriod = getPreviousPeriod(filters);

    if (previousPeriod) {
        const [current, previous] = await Promise.all([
            db.review.count({ where: buildAnalyticsWhere(shopDomain, filters) }),
            db.review.count({ where: buildAnalyticsWhere(shopDomain, previousPeriod) }),
        ]);
        return {
            current,
            previous,
            delta: current - previous,
            currentLabel: "Selected period",
            previousLabel: "Previous period",
            showTrend: true,
        };
    }

    const now = new Date();
    const d7 = new Date(now - 7 * 24 * 60 * 60 * 1000);
    const d14 = new Date(now - 14 * 24 * 60 * 60 * 1000);
    const [current, previous] = await Promise.all([
        db.review.count({ where: { shopDomain, createdAt: { gte: d7 } } }),
        db.review.count({ where: { shopDomain, createdAt: { gte: d14, lt: d7 } } }),
    ]);
    return {
        current,
        previous,
        delta: current - previous,
        currentLabel: "Last 7 days",
        previousLabel: "Prior 7 days",
        showTrend: !filters.isAllTime,
    };
}

async function getRequestFunnel(shopDomain, filters = {}) {
    const dateWhere = buildDateWhere(filters);
    const base = { shopDomain, ...dateWhere };

    const [sent, viewed, clicked, reviewed] = await Promise.all([
        db.reviewRequest.count({ where: { ...base, status: { in: ["sent", "viewed", "clicked", "reviewed"] } } }),
        db.reviewRequest.count({ where: { ...base, viewedAt: { not: null } } }),
        db.reviewRequest.count({ where: { ...base, clickedAt: { not: null } } }),
        db.reviewRequest.count({ where: { ...base, status: "reviewed" } }),
    ]);

    return { sent, viewed, clicked, reviewed };
}

export const analyticsService = {
    async getDashboardStats(ctx, filters = {}) {
        const { shopDomain } = ctx;
        const where = buildAnalyticsWhere(shopDomain, filters);

        const [total, grouped] = await Promise.all([
            db.review.count({ where }),
            db.review.groupBy({
                by: ["status"],
                where,
                _count: { status: true },
                _avg: { rating: true },
            }),
        ]);

        const byStatus = normalizeStatusMap(grouped);
        const ratingSum = grouped.reduce((sum, g) => sum + (g._avg.rating ?? 0) * g._count.status, 0);
        const averageRating = total > 0 ? Math.round((ratingSum / total) * 10) / 10 : 0;

        return {
            total,
            pending: byStatus.pending,
            published: byStatus.published,
            averageRating,
            byStatus,
        };
    },

    async getAnalyticsDashboard(shopDomain, filters = {}) {
        const EMPTY_BASE = { total: 0, pending: 0, published: 0, averageRating: 0, byStatus: normalizeStatusMap([]) };
        const where = buildAnalyticsWhere(shopDomain, filters);

        const settled = await Promise.allSettled([
            this.getDashboardStats({ shopDomain }, filters),
            getRatingDistribution(shopDomain, filters),
            getTopProducts(shopDomain, filters, 5),
            getSourceBreakdown(shopDomain, filters),
            getRecentActivityCounts(shopDomain, filters),
            db.review.count({ where: { ...where, isVerifiedBuyer: true } }),
            db.review.count({ where: { ...where, publicReply: { not: null } } }),
            getRequestFunnel(shopDomain, filters),
        ]);

        const resolve = (result, fallback) => {
            if (result.status === "fulfilled") return result.value;
            console.error("[analyticsService] query failed:", result.reason?.message);
            return fallback;
        };

        const baseStats = resolve(settled[0], EMPTY_BASE);
        const ratingDistribution = resolve(settled[1], EMPTY_DIST);
        const topProducts = resolve(settled[2], []);
        const sourceBreakdown = resolve(settled[3], EMPTY_SRC);
        const recentActivity = resolve(settled[4], { current: 0, previous: 0, delta: 0, currentLabel: "Last 7 days", previousLabel: "Prior 7 days", showTrend: true });
        const verifiedCount = resolve(settled[5], 0);
        const repliedCount = resolve(settled[6], 0);
        const requestFunnel = resolve(settled[7], { sent: 0, viewed: 0, clicked: 0, reviewed: 0 });

        const total = baseStats.total;
        const responseRate = total > 0 ? Math.round((repliedCount / total) * 100) : 0;
        const verifiedPct = total > 0 ? Math.round((verifiedCount / total) * 100) : 0;

        return {
            kpi: {
                total,
                published: baseStats.published,
                pending: baseStats.pending,
                averageRating: baseStats.averageRating,
                responseRate,
                verifiedPct,
            },
            byStatus: baseStats.byStatus,
            ratingDistribution,
            topProducts,
            sourceBreakdown,
            recentActivity,
            requestFunnel,
        };
    },

    async getRecentReviews(shopDomain, limit = 5) {
        const [pendingReviews, otherReviews] = await Promise.all([
            db.review.findMany({
                where: { shopDomain, status: "pending" },
                orderBy: { createdAt: "desc" },
                take: limit,
                select: {
                    id: true,
                    name: true,
                    rating: true,
                    comment: true,
                    status: true,
                    productTitle: true,
                    createdAt: true,
                },
            }),
            db.review.findMany({
                where: { shopDomain, status: { not: "pending" } },
                orderBy: { createdAt: "desc" },
                take: limit,
                select: {
                    id: true,
                    name: true,
                    rating: true,
                    comment: true,
                    status: true,
                    productTitle: true,
                    createdAt: true,
                },
            }),
        ]);

        return [...pendingReviews, ...otherReviews].slice(0, limit);
    },
};
