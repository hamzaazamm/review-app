import db from "@/db.server";
import { reviewRepository } from "@/repositories/review.repository";

export const REVIEWS_PAGE_SIZE = 10;

function parseBooleanFilter(value) {
    if (value === "true") return true;
    if (value === "false") return false;
    return null;
}

function parseDateBoundary(value, endOfDay = false) {
    if (!value) return null;
    const date = new Date(`${value}T${endOfDay ? "23:59:59.999" : "00:00:00.000"}Z`);
    return Number.isNaN(date.getTime()) ? null : date;
}

export function buildReviewWhere(shopDomain, filters = {}) {
    const {
        status,
        statusFilter,
        query,
        rating,
        verified,
        media,
        reply,
        source,
        dateFrom,
        dateTo,
        type,
    } = filters;

    const verifiedValue = parseBooleanFilter(verified);
    const mediaValue = parseBooleanFilter(media);
    const replyValue = parseBooleanFilter(reply);
    const from = parseDateBoundary(dateFrom);
    const to = parseDateBoundary(dateTo, true);

    const resolvedStatus = statusFilter && statusFilter !== "all"
        ? statusFilter
        : (status && status !== "all" ? status : null);

    return {
        shopDomain,
        ...(resolvedStatus ? { status: resolvedStatus } : {}),
        ...(query ? {
            OR: [
                { name: { contains: query, mode: "insensitive" } },
                { email: { contains: query, mode: "insensitive" } },
                { title: { contains: query, mode: "insensitive" } },
                { comment: { contains: query, mode: "insensitive" } },
                { productTitle: { contains: query, mode: "insensitive" } },
            ],
        } : {}),
        ...(rating ? { rating: Number(rating) } : {}),
        ...(verifiedValue !== null ? { isVerifiedBuyer: verifiedValue } : {}),
        ...(mediaValue !== null ? { mediaUrls: { isEmpty: !mediaValue } } : {}),
        ...(replyValue === true ? { publicReply: { not: null } } : {}),
        ...(replyValue === false ? { publicReply: null } : {}),
        ...(source && source !== "all"
            ? source === "import"
                ? { importedFrom: { not: null } }
                : { source }
            : {}),
        ...(from || to ? {
            createdAt: {
                ...(from ? { gte: from } : {}),
                ...(to ? { lte: to } : {}),
            },
        } : {}),
        ...(type === "rating_only" ? { comment: null } : {}),
        ...(type === "with_replies" ? { publicReply: { not: null } } : {}),
        ...(type === "without_replies" ? { publicReply: null } : {}),
        ...(type === "has_photos" ? { mediaUrls: { isEmpty: false } } : {}),
        ...(type === "has_video" ? { url: { not: null } } : {}),
        ...(type === "verified" ? { isVerifiedBuyer: true } : {}),
        ...(type === "not_verified" ? { isVerifiedBuyer: false } : {}),
        ...(type === "has_email" ? { email: { not: null } } : {}),
    };
}

function getReviewOrder(filters = {}) {
    const { sortKey, sortDir } = filters;
    const orderField =
        sortKey === "customer" ? "name" :
            sortKey === "rating" ? "rating" :
                "createdAt";

    return { [orderField]: sortDir || "desc" };
}

export const reviewService = {
    async getReviews(ctx, filters = {}) {
        const { shopDomain } = ctx;
        const { page = 1 } = filters;

        const skip = (page - 1) * REVIEWS_PAGE_SIZE;
        const where = buildReviewWhere(shopDomain, filters);

        const [reviews, total] = await Promise.all([
            db.review.findMany({
                where,
                orderBy: getReviewOrder(filters),
                skip,
                take: REVIEWS_PAGE_SIZE,
            }),
            db.review.count({ where }),
        ]);

        return { reviews, total, page, pageSize: REVIEWS_PAGE_SIZE };
    },

    async getReviewSummary(shopDomain, filters = {}) {
        const where = buildReviewWhere(shopDomain, filters);

        const now = new Date();
        const t30 = new Date(now - 30 * 24 * 60 * 60 * 1000);
        const t60 = new Date(now - 60 * 24 * 60 * 60 * 1000);
        const tBase = { shopDomain };

        const [
            total, pending, published, ratingAgg,
            cTotal, cPublished, cRating,
            pTotal, pPublished, pRating,
        ] = await Promise.all([
            db.review.count({ where }),
            db.review.count({ where: { ...where, status: "pending" } }),
            db.review.count({ where: { ...where, status: "published" } }),
            db.review.aggregate({ where: { ...where, rating: { not: null } }, _avg: { rating: true } }),
            db.review.count({ where: { ...tBase, createdAt: { gte: t30 } } }),
            db.review.count({ where: { ...tBase, status: "published", createdAt: { gte: t30 } } }),
            db.review.aggregate({ where: { ...tBase, rating: { not: null }, createdAt: { gte: t30 } }, _avg: { rating: true } }),
            db.review.count({ where: { ...tBase, createdAt: { gte: t60, lt: t30 } } }),
            db.review.count({ where: { ...tBase, status: "published", createdAt: { gte: t60, lt: t30 } } }),
            db.review.aggregate({ where: { ...tBase, rating: { not: null }, createdAt: { gte: t60, lt: t30 } }, _avg: { rating: true } }),
        ]);

        const avg = (agg) => agg._avg.rating ?? 0;
        const rate = (pub, tot) => tot ? Math.round((pub / tot) * 100) : 0;

        return {
            total,
            pending,
            averageRating: ratingAgg._avg.rating ? Math.round(ratingAgg._avg.rating * 10) / 10 : 0,
            publishedRate: total ? Math.round((published / total) * 100) : 0,
            trends: {
                total: cTotal - pTotal,
                averageRating: Math.round((avg(cRating) - avg(pRating)) * 10) / 10,
                publishedRate: rate(cPublished, cTotal) - rate(pPublished, pTotal),
            },
        };
    },

    async getById(shopDomain, id) {
        return reviewRepository.getById(shopDomain, id);
    },

    async updateStatus(shopDomain, id, status, extra = {}) {
        return db.review.updateMany({
            where: { id, shopDomain },
            data: { status, ...extra },
        });
    },

    async updateFields(shopDomain, id, data) {
        return db.review.updateMany({
            where: { id, shopDomain },
            data,
        });
    },

    async deleteReview(shopDomain, id) {
        return reviewRepository.delete(shopDomain, id);
    },

    async bulkUpdateStatus(shopDomain, ids, status) {
        return reviewRepository.bulkUpdateStatus(shopDomain, ids, status);
    },

    async bulkDelete(shopDomain, ids) {
        return reviewRepository.bulkDelete(shopDomain, ids);
    },

    async getTabCounts(shopDomain) {
        return reviewRepository.countByStatus(shopDomain);
    },

    async getProductStats(shopDomain, productId) {
        return reviewRepository.getProductStats(shopDomain, productId);
    },

    async countDistinctPublishedProducts(shopDomain) {
        return reviewRepository.countDistinctPublishedProducts(shopDomain);
    },

    async getDistinctPublishedProductIds(shopDomain) {
        return reviewRepository.getDistinctPublishedProductIds(shopDomain);
    },

    async getManyByIds(shopDomain, ids) {
        return reviewRepository.getManyByIds(shopDomain, ids);
    },

    async getAdjacentIds(shopDomain, reviewId) {
        return reviewRepository.getAdjacentIds(shopDomain, reviewId);
    },

    async getReviewsForExport(shopDomain, filters = {}) {
        const where = buildReviewWhere(shopDomain, filters);
        return db.review.findMany({
            where,
            orderBy: getReviewOrder(filters),
        });
    }
};
