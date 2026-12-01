import db from "@/db.server";

export const reviewRequestRepository = {
    async create(data) {
        return db.reviewRequest.create({ data });
    },

    async createMany(dataArray) {
        return db.reviewRequest.createMany({ data: dataArray, skipDuplicates: true });
    },

    async findByTokenHash(tokenHash) {
        return db.reviewRequest.findUnique({ where: { tokenHash } });
    },

    async findByShopAndOrder(shopDomain, orderId) {
        return db.reviewRequest.findMany({
            where: { shopDomain, orderId },
            orderBy: { createdAt: "desc" },
        });
    },

    async findManyByIds(shopDomain, ids) {
        if (!ids?.length) return [];
        return db.reviewRequest.findMany({
            where: { shopDomain, id: { in: ids } },
        });
    },

    /** Check if any active (not expired/failed/skipped) request exists for this order. */
    async hasPendingOrSentForOrder(shopDomain, orderId) {
        const count = await db.reviewRequest.count({
            where: {
                shopDomain,
                orderId,
                status: { in: ["pending", "sent", "viewed", "clicked"] },
            },
        });
        return count > 0;
    },

    /** Check if a customer has already submitted a review via token for this product. */
    async hasReviewedForProduct(shopDomain, customerEmail, productId) {
        const count = await db.reviewRequest.count({
            where: {
                shopDomain,
                customerEmail: customerEmail.toLowerCase(),
                productId,
                status: "reviewed",
            },
        });
        return count > 0;
    },

    async updateStatus(id, status, extra = {}) {
        return db.reviewRequest.update({
            where: { id },
            data: { status, ...extra },
        });
    },

    async markViewed(id) {
        return db.reviewRequest.update({
            where: { id },
            data: { status: "viewed", viewedAt: new Date() },
        });
    },

    async markClicked(id) {
        return db.reviewRequest.update({
            where: { id },
            data: { status: "clicked", clickedAt: new Date() },
        });
    },

    async markReviewed(id, reviewId = null) {
        return db.reviewRequest.update({
            where: { id },
            data: { status: "reviewed", reviewedAt: new Date(), ...(reviewId ? { reviewId } : {}) },
        });
    },

    async renewForResend(id, { tokenHash, expiresAt }) {
        return db.reviewRequest.update({
            where: { id },
            data: {
                tokenHash,
                expiresAt,
                status: "pending",
                emailQueueId: null,
                viewedAt: null,
                clickedAt: null,
                failureReason: null,
                resendCount: { increment: 1 },
            },
        });
    },

    async markSent(id, emailQueueId) {
        return db.reviewRequest.update({
            where: { id },
            data: { status: "sent", emailQueueId },
        });
    },

    async markFailed(id, reason) {
        return db.reviewRequest.update({
            where: { id },
            data: { status: "failed", failureReason: reason },
        });
    },

    async markSkipped(id, reason) {
        return db.reviewRequest.update({
            where: { id },
            data: { status: "skipped", failureReason: reason || null },
        });
    },

    async countByShop(shopDomain) {
        return db.reviewRequest.count({ where: { shopDomain } });
    },

    async countByStatus(shopDomain, status) {
        return db.reviewRequest.count({ where: { shopDomain, status } });
    },

    async deleteAllByShop(shopDomain) {
        return db.$transaction([
            db.emailQueue.deleteMany({ where: { shopDomain } }),
            db.reviewRequest.deleteMany({ where: { shopDomain } }),
        ]);
    },

    /** Batch-expire tokens past their expiry date. Call periodically. */
    async markExpiredBatch(shopDomain) {
        return db.reviewRequest.updateMany({
            where: {
                shopDomain,
                status: { in: ["pending", "sent", "viewed", "clicked"] },
                expiresAt: { lt: new Date() },
            },
            data: { status: "expired" },
        });
    },

    async listByShop(shopDomain, { status, search, page = 1, limit = 20 } = {}) {
        const skip = (page - 1) * limit;
        const where = { shopDomain };
        if (status && status !== "all") where.status = status;
        if (search) {
            where.OR = [
                { customerEmail: { contains: search, mode: "insensitive" } },
                { orderId: { contains: search } },
                { orderName: { contains: search } },
                { productTitle: { contains: search, mode: "insensitive" } },
            ];
        }
        const [rows, total] = await Promise.all([
            db.reviewRequest.findMany({
                where,
                orderBy: { createdAt: "desc" },
                take: limit,
                skip,
            }),
            db.reviewRequest.count({ where }),
        ]);

        const requestIds = rows.map((row) => row.id);
        const queues = requestIds.length
            ? await db.emailQueue.findMany({
                where: {
                    shopDomain,
                    type: "review_request",
                    requestIds: { hasSome: requestIds },
                },
                select: {
                    id: true,
                    requestIds: true,
                    scheduledAt: true,
                    sentAt: true,
                    createdAt: true,
                    trigger: true,
                    status: true,
                    attempts: true,
                    error: true,
                },
                orderBy: { createdAt: "desc" },
            })
            : [];

        const queueByRequestId = new Map();
        for (const queue of queues) {
            for (const requestId of queue.requestIds) {
                if (requestIds.includes(requestId) && !queueByRequestId.has(requestId)) {
                    queueByRequestId.set(requestId, queue);
                }
            }
        }

        return {
            rows: rows.map((row) => {
                const queue = queueByRequestId.get(row.id);
                return {
                    ...row,
                    createdAt: queue?.createdAt ?? row.createdAt,
                    scheduledAt: queue?.scheduledAt ?? null,
                    sentAt: queue?.sentAt ?? null,
                    queueStatus: queue?.status ?? null,
                    queueTrigger: queue?.trigger ?? null,
                    queueAttempts: queue?.attempts ?? 0,
                    queueError: queue?.error ?? null,
                };
            }),
            total,
        };
    },
};
