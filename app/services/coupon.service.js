import { createBasicDiscountCode } from "@/graphql/mutations/discount.server";
import { couponRepository } from "@/repositories/coupon.repository";
import { productManagementRepository } from "@/repositories/product-management.repository";
import { emailService } from "@/services/email.service";
import { PLAN_KEYS, isPlanAtLeast } from "@/utils/constants/plans";

function generateCode(prefix) {
    const rand = Math.random().toString(36).substring(2, 10).toUpperCase();
    return prefix ? `${prefix.toUpperCase()}-${rand}` : rand;
}

export const couponService = {
    async issueCoupon(admin, shopDomain, review, shop) {
        // Idempotency — skip if already issued for this review
        const existing = await couponRepository.getByReview(shopDomain, review.id);
        if (existing) return existing;

        // Guard: downgraded shops should not issue new coupons
        if (!isPlanAtLeast(shop.planName, PLAN_KEYS.PRO)) return null;

        // Guard: respect per-product coupon toggle
        if (review.productId) {
            const productSettings = await productManagementRepository.getProductSettings(
                shopDomain,
                review.productId,
            );
            if (productSettings?.couponsEnabled === false) return null;
        }

        const code = generateCode(shop.couponPrefix);
        const minOrderAmount = shop.couponMinOrder > 0 ? String(shop.couponMinOrder) : null;

        const discountGid = await createBasicDiscountCode(admin, {
            title: `Review Reward - ${review.name || review.email}`,
            code,
            discountPercent: (shop.couponDiscount ?? 10) / 100,
            minOrderAmount,
        });

        const coupon = await couponRepository.create({
            shopDomain,
            reviewId: review.id,
            code,
            discountGid,
        });

        // Queue the thank-you email — fire and forget
        emailService
            .queueCouponEmail({
                shopDomain,
                reviewId: review.id,
                customerEmail: review.email,
                customerName: review.name,
                couponCode: code,
                couponDiscount: shop.couponDiscount ?? 10,
            })
            .catch((err) => console.error("[couponService] queueCouponEmail failed:", err.message));

        return coupon;
    },

    async getByReview(shopDomain, reviewId) {
        return couponRepository.getByReview(shopDomain, reviewId);
    },

    async getCouponsForShop(shopDomain, page = 1, pageSize = 20) {
        return couponRepository.getByShop(shopDomain, page, pageSize);
    },
};
