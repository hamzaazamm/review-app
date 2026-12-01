import db from "@/db.server";

export const couponRepository = {
    async create({ shopDomain, reviewId, code, discountGid, expiresAt = null }) {
        return db.coupon.create({
            data: { shopDomain, reviewId, code, discountGid, expiresAt },
        });
    },

    async getByReview(shopDomain, reviewId) {
        return db.coupon.findFirst({
            where: { shopDomain, reviewId },
        });
    },

    async getByShop(shopDomain, page = 1, pageSize = 20) {
        const skip = (page - 1) * pageSize;
        const [coupons, total] = await Promise.all([
            db.coupon.findMany({
                where: { shopDomain },
                orderBy: { createdAt: "desc" },
                skip,
                take: pageSize,
                include: {
                    review: {
                        select: { name: true, email: true, productTitle: true, rating: true },
                    },
                },
            }),
            db.coupon.count({ where: { shopDomain } }),
        ]);
        return { coupons, total, pageSize };
    },

    async markUsed(id) {
        return db.coupon.update({
            where: { id },
            data: { usedAt: new Date() },
        });
    },
};
