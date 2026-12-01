import { VALID_MODERATION_MODES } from "@/utils/constants/moderation";

export function parseModerationMode(value) {
    return VALID_MODERATION_MODES.includes(value) ? value : "auto_publish";
}

export function parseMinRating(value) {
    const rating = parseInt(value || "1", 10);
    if (Number.isNaN(rating)) return 1;
    return Math.min(5, Math.max(1, rating));
}

export function parseMinReviewLength(value) {
    const n = parseInt(value || "0", 10);
    if (Number.isNaN(n)) return 0;
    return Math.min(500, Math.max(0, n));
}

export function normalizeBlockedKeywords(raw) {
    return (raw ?? "").split("\n").map((k) => k.trim().toLowerCase()).filter(Boolean).join("\n");
}

export function countKeywords(raw) {
    return (raw ?? "").split("\n").filter(Boolean).length;
}
