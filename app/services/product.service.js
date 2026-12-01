import db from "@/db.server";

function cleanProductId(productId) {
    return String(productId || "").replace("gid://shopify/Product/", "");
}

function productIdVariants(productId) {
    const cleanId = cleanProductId(productId);
    return [cleanId, `gid://shopify/Product/${cleanId}`];
}

export const productService = {
    async getProductReviews(shop, productId) {
        const cleanId = cleanProductId(productId);

        return db.review.findMany({
            where: {
                shopDomain: shop,
                productId: { in: productIdVariants(cleanId) },
            },
            orderBy: { createdAt: "desc" },
        });
    },

    async getReviewCounts(shop, productIds) {
        const cleanIds = productIds.map(cleanProductId);
        const lookupIds = cleanIds.flatMap(productIdVariants);

        const counts = await db.review.groupBy({
            by: ["productId"],
            where: {
                shopDomain: shop,
                productId: { in: lookupIds },
            },
            _count: { id: true },
            _avg: { rating: true },
        });

        const map = {};
        counts.forEach((c) => {
            const cleanId = cleanProductId(c.productId);
            const previous = map[cleanId] ?? { count: 0, ratingTotal: 0 };
            const count = c._count.id;
            const avg = c._avg.rating ?? 0;

            map[cleanId] = {
                count: previous.count + count,
                ratingTotal: previous.ratingTotal + avg * count,
            };
        });

        return Object.fromEntries(
            Object.entries(map).map(([productId, stats]) => [
                productId,
                {
                    count: stats.count,
                    avg: stats.count ? Number((stats.ratingTotal / stats.count).toFixed(1)) : null,
                },
            ])
        );
    },
};
