import {
    REVIEW_PROXY_DEFAULT_LIMIT,
    REVIEW_PROXY_MAX_LIMIT,
    REVIEW_PROXY_PRODUCT_GID_PREFIX,
} from "@/utils/constants/reviewProxy";

export function clampInt(value, min, max, fallback) {
    const parsed = parseInt(value, 10);
    if (Number.isNaN(parsed)) return fallback;
    return Math.min(Math.max(parsed, min), max);
}

export function normalizeProductId(productId) {
    return String(productId || "").replace(REVIEW_PROXY_PRODUCT_GID_PREFIX, "");
}

export function numericThemeId(themeGid) {
    return String(themeGid || "").split("/").pop() || null;
}

export function averageRating(value) {
    return value ? Math.round(value * 10) / 10 : 0;
}

export function ratingBreakdown(rows) {
    return rows.map((row) => ({ rating: row.rating, count: row._count.rating }));
}

export function proxyPagination(url) {
    const limit = Math.min(parseInt(url.searchParams.get("limit") || String(REVIEW_PROXY_DEFAULT_LIMIT), 10), REVIEW_PROXY_MAX_LIMIT);
    const page = Math.max(parseInt(url.searchParams.get("page") || "1", 10), 1);
    return {
        limit,
        page,
        skip: (page - 1) * limit,
    };
}

export async function parseReviewProxyPayload(request) {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
        return { body: await request.json(), files: [] };
    }

    const formData = await request.formData();
    const body = {};
    for (const [key, value] of formData.entries()) {
        if (key !== "images" && typeof value === "string") body[key] = value;
    }
    const files = formData
        .getAll("images")
        .filter((file) => file && typeof file !== "string" && file.size > 0);
    return { body, files };
}
