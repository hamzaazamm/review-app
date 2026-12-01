import { COUPON_DISCOUNT_MAX, COUPON_DISCOUNT_MIN, COUPON_PREFIX_MAX_LENGTH } from "@/utils/constants/coupon";

export function clampDiscount(value) {
    const n = Math.min(COUPON_DISCOUNT_MAX, Math.max(COUPON_DISCOUNT_MIN, parseInt(value || "1", 10)));
    return Number.isNaN(n) ? 10 : n;
}

export function formatCouponPrefix(value) {
    return value.toUpperCase().replace(/[^A-Z0-9]/g, "").substring(0, COUPON_PREFIX_MAX_LENGTH);
}

export function clampMinOrder(value) {
    const n = Math.max(0, parseInt(value || "0", 10));
    return Number.isNaN(n) ? 0 : n;
}
