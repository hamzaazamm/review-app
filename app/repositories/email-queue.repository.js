import db from "@/db.server";

const BATCH_SIZE = 10;

// Minutes to wait before retrying after each failed attempt (exponential-ish backoff)
const BACKOFF_MINUTES = [5, 30, 120];

export const emailQueueRepository = {
    async enqueue({
        shopDomain,
        type,
        toEmail,
        toName,
        orderId,
        orderName,
        trigger,
        reviewId,
        productIds,
        productsJson,
        scheduledAt,
        requestIds,
        maxAttempts,
    }) {
        return db.emailQueue.create({
            data: {
                shopDomain,
                type,
                toEmail,
                toName: toName || null,
                orderId: orderId || null,
                orderName: orderName || null,
                trigger: trigger || null,
                reviewId: reviewId || null,
                productIds: productIds || [],
                productsJson: productsJson || null,
                scheduledAt,
                requestIds: requestIds || [],
                maxAttempts: maxAttempts ?? 3,
            },
        });
    },

    async claimDue(shopDomain) {
        const now = new Date();
        const rows = await db.emailQueue.findMany({
            where: {
                shopDomain,
                status: "pending",
                scheduledAt: { lte: now },
                OR: [{ nextRetryAt: null }, { nextRetryAt: { lte: now } }],
            },
            orderBy: { scheduledAt: "asc" },
            take: BATCH_SIZE,
        });
        if (rows.length === 0) return [];

        const ids = rows.map((r) => r.id);
        // Atomic claim — only update rows still in "pending" to prevent double-send
        await db.emailQueue.updateMany({
            where: { id: { in: ids }, status: "pending" },
            data: { status: "processing" },
        });
        return rows;
    },

    async listShopsWithDueRows() {
        const now = new Date();
        const rows = await db.emailQueue.findMany({
            where: {
                status: "pending",
                scheduledAt: { lte: now },
                OR: [{ nextRetryAt: null }, { nextRetryAt: { lte: now } }],
            },
            select: { shopDomain: true },
            distinct: ["shopDomain"],
            take: 50,
        });
        return rows.map((row) => row.shopDomain);
    },

    async markSent(id) {
        return db.emailQueue.update({
            where: { id },
            data: { status: "sent", sentAt: new Date(), nextRetryAt: null },
        });
    },

    async markFailed(id, error, attempts, maxAttempts) {
        const max = maxAttempts ?? 3;
        const backoffIdx = Math.min(attempts - 1, BACKOFF_MINUTES.length - 1);
        const backoffMinutes = BACKOFF_MINUTES[backoffIdx] ?? null;

        const willRetry = attempts < max && backoffMinutes !== null;
        const nextRetryAt = willRetry
            ? new Date(Date.now() + backoffMinutes * 60 * 1000)
            : null;

        return db.emailQueue.update({
            where: { id },
            data: {
                status: willRetry ? "pending" : "failed",
                error: String(error).slice(0, 500),
                attempts,
                nextRetryAt,
            },
        });
    },

    /** Manual retry — reset attempt counter so merchant gets a fresh 3-attempt window. */
    async retryFailed(id) {
        return db.emailQueue.update({
            where: { id },
            data: { status: "pending", error: null, nextRetryAt: null, attempts: 0 },
        });
    },

    async retryFailedForShop(shopDomain) {
        return db.emailQueue.updateMany({
            where: { shopDomain, type: { in: ["review_request", "reminder"] }, status: "failed" },
            data: { status: "pending", error: null, nextRetryAt: null, attempts: 0 },
        });
    },

    async makePendingReviewRequestsDue(shopDomain) {
        return db.emailQueue.updateMany({
            where: {
                shopDomain,
                type: "review_request",
                status: "pending",
            },
            data: {
                scheduledAt: new Date(),
                nextRetryAt: null,
            },
        });
    },

    async cancelAllForShop(shopDomain) {
        return db.emailQueue.updateMany({
            where: { shopDomain, status: "pending" },
            data: { status: "cancelled" },
        });
    },

    async getById(id) {
        return db.emailQueue.findUnique({ where: { id } });
    },

    async hasSentForOrder(shopDomain, orderId) {
        const count = await db.emailQueue.count({
            where: { shopDomain, orderId, type: "review_request", status: { in: ["pending", "processing", "sent"] } },
        });
        return count > 0;
    },

    async hasReminderForOrder(shopDomain, orderId) {
        const count = await db.emailQueue.count({
            where: { shopDomain, orderId, type: "reminder", status: { in: ["pending", "processing", "sent"] } },
        });
        return count > 0;
    },

    async listByShop(shopDomain, { status, search, page = 1, limit = 20 } = {}) {
        const skip = (page - 1) * limit;
        const where = { shopDomain, type: "review_request" };
        if (status && status !== "all") where.status = status;
        if (search) {
            where.OR = [
                { toEmail: { contains: search, mode: "insensitive" } },
                { orderId: { contains: search } },
                { orderName: { contains: search } },
            ];
        }
        const [rows, total] = await Promise.all([
            db.emailQueue.findMany({
                where,
                orderBy: { createdAt: "desc" },
                take: limit,
                skip,
            }),
            db.emailQueue.count({ where }),
        ]);
        return { rows, total };
    },
};
