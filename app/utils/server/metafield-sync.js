import { reviewService } from "@/services/review.service";
import { setProductReviewStats } from "@/graphql/mutations/metafield.server";
import { GID_PREFIXES } from "@/utils/constants/metafields";
import { STORE_REVIEW_PRODUCT_ID } from "@/utils/constants/reviews";

function cleanProductId(productId) {
    return String(productId || "").replace(GID_PREFIXES.PRODUCT, "");
}

function isSyncableProductId(productId) {
    const cleanedId = cleanProductId(productId);
    return cleanedId && cleanedId !== STORE_REVIEW_PRODUCT_ID && /^\d+$/.test(cleanedId);
}

export async function syncMetafieldsForProducts(admin, shopDomain, affectedReviews) {
    const uniqueProductIds = [
        ...new Set(
            affectedReviews
                .map((r) => r.productId)
                .filter(isSyncableProductId)
                .map(cleanProductId)
        ),
    ];

    await Promise.all(
        uniqueProductIds.map(async (productId) => {
            const stats = await reviewService.getProductStats(shopDomain, productId);
            const gid = `${GID_PREFIXES.PRODUCT}${productId}`;
            await setProductReviewStats(admin, gid, stats).catch((err) =>
                console.error(`[metafield-sync] failed for product ${productId}:`, err.message)
            );
        })
    );
}
