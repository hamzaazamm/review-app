import { NOTIF_DEFAULTS, NOTIF_THRESHOLD_OPTIONS } from "@/utils/constants/notifications";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export function getAdminNotifConfigForShop(notifSettings) {
    return {
        email1: notifSettings?.notifEmail1 ?? NOTIF_DEFAULTS.email1,
        email2: notifSettings?.notifEmail2 ?? NOTIF_DEFAULTS.email2,
        email3: notifSettings?.notifEmail3 ?? NOTIF_DEFAULTS.email3,
        notifNewReview: notifSettings?.notifNewReview ?? NOTIF_DEFAULTS.notifNewReview,
        notifCopyToCustomerEmail: notifSettings?.notifCopyToCustomerEmail ?? NOTIF_DEFAULTS.notifCopyToCustomerEmail,
        notifNegativeThreshold: notifSettings?.notifNegativeThreshold ?? NOTIF_DEFAULTS.notifNegativeThreshold,
        notifNegativeAltEnabled: notifSettings?.notifNegativeAltEnabled ?? NOTIF_DEFAULTS.notifNegativeAltEnabled,
        negativeEmail1: notifSettings?.notifNegativeEmail1 ?? NOTIF_DEFAULTS.negativeEmail1,
        negativeEmail2: notifSettings?.notifNegativeEmail2 ?? NOTIF_DEFAULTS.negativeEmail2,
        negativeEmail3: notifSettings?.notifNegativeEmail3 ?? NOTIF_DEFAULTS.negativeEmail3,
    };
}

export function getActiveNotifEmails(e1, e2, e3) {
    return [e1, e2, e3].map((e) => e?.trim()).filter(Boolean);
}

export function thresholdMatchesRating(threshold, rating) {
    if (threshold === "none") return false;
    if (threshold === "all") return true;
    if (threshold === "lt4") return rating < 4;
    if (threshold === "lt3") return rating < 3;
    if (threshold === "lt2") return rating < 2;
    return false;
}

export function parseNotifEmail(value) {
    const trimmed = (value ?? "").trim().toLowerCase();
    if (!trimmed) return null;
    return EMAIL_REGEX.test(trimmed) ? trimmed : null;
}

export function isValidThreshold(value) {
    return NOTIF_THRESHOLD_OPTIONS.some((o) => o.value === value);
}

export function buildNewReviewHtml(review, shopName) {
    const stars = "★".repeat(review.rating || 0) + "☆".repeat(5 - (review.rating || 0));
    const name = escapeHtml(review.name || "Anonymous");
    const product = escapeHtml(review.productTitle || "a product");
    const title = review.title ? `<p style="margin:0 0 8px;font-weight:600;">${escapeHtml(review.title)}</p>` : "";
    const comment = review.comment ? `<p style="margin:0 0 16px;color:#444;">${escapeHtml(review.comment)}</p>` : "";
    return `
    <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#1a1a1a;">
      <h2 style="margin:0 0 16px;font-size:20px;">New review on ${escapeHtml(shopName)}</h2>
      <p style="margin:0 0 8px;font-size:24px;color:#f5a623;">${stars}</p>
      <p style="margin:0 0 8px;"><strong>${name}</strong> reviewed <strong>${product}</strong></p>
      ${title}
      ${comment}
      <p style="font-size:12px;color:#999;">Status: ${escapeHtml(review.status)}</p>
    </div>`;
}

export function buildNegativeReviewHtml(review, shopName) {
    const stars = "★".repeat(review.rating || 0) + "☆".repeat(5 - (review.rating || 0));
    const name = escapeHtml(review.name || "Anonymous");
    const product = escapeHtml(review.productTitle || "a product");
    const title = review.title ? `<p style="margin:0 0 8px;font-weight:600;">${escapeHtml(review.title)}</p>` : "";
    const comment = review.comment ? `<p style="margin:0 0 16px;color:#444;">${escapeHtml(review.comment)}</p>` : "";
    return `
    <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#1a1a1a;">
      <h2 style="margin:0 0 16px;font-size:20px;color:#c0392b;">Negative review on ${escapeHtml(shopName)}</h2>
      <p style="margin:0 0 8px;font-size:24px;color:#c0392b;">${stars}</p>
      <p style="margin:0 0 8px;"><strong>${name}</strong> reviewed <strong>${product}</strong></p>
      ${title}
      ${comment}
      <p style="font-size:12px;color:#999;">Rating: ${review.rating}&#9733; &mdash; Status: ${escapeHtml(review.status)}</p>
    </div>`;
}
