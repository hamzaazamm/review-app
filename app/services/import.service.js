import db from "@/db.server";
import { normalizeRow } from "@/utils/helpers/csv";
import { fetchAllProductsForImport } from "@/graphql/queries/products.server";
import { STORE_REVIEW_PRODUCT_ID, STORE_REVIEW_PRODUCT_TITLE } from "@/utils/constants/reviews";

const MAX_ROWS = 5000;

function buildProductMap(products) {
    const byId = new Map();
    const byHandle = new Map();
    const bySku = new Map();

    for (const p of products) {
        byId.set(p.id, p);
        const numericId = p.id.split("/").pop();
        if (numericId) byId.set(numericId, p);
        if (p.handle) byHandle.set(p.handle.toLowerCase(), p);
        for (const sku of p.skus) {
            if (sku) bySku.set(sku.toLowerCase(), p);
        }
    }
    return { byId, byHandle, bySku };
}

function normalizeOverrides(overrides) {
    const normalized = {};
    for (const [k, v] of Object.entries(overrides)) {
        if (k && v) normalized[k.trim()] = String(v).trim();
    }
    return normalized;
}

function extractHandleFromUrl(str) {
    const match = str.match(/\/products\/([^/?#\s]+)/);
    return match ? match[1].toLowerCase() : null;
}

function resolveProduct(normalized, { byId, byHandle, bySku }) {
    const raw = (normalized.productHandle || "").trim();
    if (!raw) return null;

    if (byId.has(raw)) return byId.get(raw);
    const numericId = raw.replace(/^gid:\/\/shopify\/Product\//, "");
    if (byId.has(numericId)) return byId.get(numericId);

    if (raw.includes("/products/")) {
        const handle = extractHandleFromUrl(raw);
        if (handle && byHandle.has(handle)) return byHandle.get(handle);
    }

    if (byHandle.has(raw.toLowerCase())) return byHandle.get(raw.toLowerCase());
    if (bySku.has(raw.toLowerCase())) return bySku.get(raw.toLowerCase());

    return null;
}

function normalizeDuplicatePart(value) {
    return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function buildStoreReviewDuplicateKey(review) {
    return [
        normalizeDuplicatePart(review.importedFrom),
        normalizeDuplicatePart(review.email || review.name),
        review.rating ?? "",
        normalizeDuplicatePart(review.title),
        normalizeDuplicatePart(review.comment),
    ].join("|");
}

export const importService = {

    async importReviewsWithProductResolution({
        admin,
        shopDomain,
        rows,
        columnMap,
        moderationMode = "auto_publish",
        importedFrom = "generic",
        productOverrides = {},
    }) {
        if (rows.length > MAX_ROWS) {
            return {
                imported: 0,
                skipped: 0,
                errors: [`File exceeds the ${MAX_ROWS} row limit. Please split it into smaller files.`],
                productIds: [],
            };
        }

        let productMap;
        try {
            const products = await fetchAllProductsForImport(admin);
            productMap = buildProductMap(products);
        } catch (err) {
            return {
                imported: 0,
                skipped: 0,
                errors: [`Could not fetch products from Shopify: ${err.message}`],
                productIds: [],
            };
        }

        const status = moderationMode === "manual" ? "pending" : "published";
        const normalizedOverrides = normalizeOverrides(productOverrides);

        const existing = await db.review.findMany({
            where: { shopDomain },
            select: { email: true, productId: true },
        });
        const existingKeys = new Set(
            existing.map((r) => `${(r.email ?? "").toLowerCase()}|${r.productId}`)
        );

        const toInsert = [];
        let skipped = 0;
        const errors = [];

        for (let i = 0; i < rows.length; i++) {
            const rowNum = i + 2;
            const normalized = normalizeRow(rows[i], columnMap);

            // Validate required fields
            const rating = parseInt(normalized.rating, 10);
            if (!normalized.comment) {
                errors.push(`Row ${rowNum}: Review body is required.`);
                skipped++;
                continue;
            }
            if (isNaN(rating) || rating < 1 || rating > 5) {
                errors.push(`Row ${rowNum}: Rating must be between 1 and 5.`);
                skipped++;
                continue;
            }

            const rawVal = (normalized.productHandle || "").trim();
            let product = null;

            const overrideId = normalizedOverrides[rawVal];

            if (overrideId) {
                product =
                    productMap.byId.get(overrideId) ??
                    productMap.byId.get(overrideId.replace(/^gid:\/\/shopify\/Product\//, "")) ??
                    { id: overrideId, title: "" };

            } else {
                product = resolveProduct(normalized, productMap);
            }

            if (!product) {
                errors.push(
                    rawVal
                        ? `Row ${rowNum}: Could not match product "${rawVal}". Check the selected identifier column or import as Store reviews.`
                        : `Row ${rowNum}: Product identifier is empty. Choose a product handle or ID column, or import as Store reviews.`
                );
                skipped++;
                continue;
            }

            // Duplicate guard
            const email = (normalized.email || "").toLowerCase();
            const productId = product.id.split("/").pop();
            const key = `${email}|${productId}`;
            if (existingKeys.has(key)) {
                skipped++;
                continue;
            }

            const mediaUrls = normalized.mediaUrls
                ? normalized.mediaUrls.split(",").map((u) => u.trim()).filter(Boolean)
                : [];

            const parsedDate = normalized.reviewDate ? new Date(normalized.reviewDate) : null;
            const validDate = parsedDate && !isNaN(parsedDate.getTime()) ? parsedDate : null;

            toInsert.push({
                shopDomain,
                productId,
                productTitle: product.title,
                name: normalized.name || "",
                email,
                rating,
                title: normalized.title || "",
                comment: normalized.comment,
                publicReply: normalized.publicReply || null,
                mediaUrls,
                status,
                source: "import",
                importedFrom,
                ...(validDate ? { createdAt: validDate } : {}),
            });

            existingKeys.add(key);
        }

        if (toInsert.length > 0) {
            await db.review.createMany({ data: toInsert });
        }

        return {
            imported: toInsert.length,
            skipped,
            errors,
            productIds: [...new Set(toInsert.map((review) => review.productId).filter(Boolean))],
        };
    },

    async importStoreReviews({
        shopDomain,
        rows,
        columnMap,
        moderationMode = "auto_publish",
        importedFrom = "generic",
        productTitle = STORE_REVIEW_PRODUCT_TITLE,
    }) {
        if (rows.length > MAX_ROWS) {
            return {
                imported: 0,
                skipped: 0,
                errors: [`File exceeds the ${MAX_ROWS} row limit. Please split it into smaller files.`],
                productIds: [],
            };
        }

        const status = moderationMode === "manual" ? "pending" : "published";
        const storeImportedFrom = `${importedFrom}_store`;
        const existing = await db.review.findMany({
            where: {
                shopDomain,
                productId: STORE_REVIEW_PRODUCT_ID,
                importedFrom: storeImportedFrom,
            },
            select: {
                email: true,
                name: true,
                rating: true,
                title: true,
                comment: true,
                importedFrom: true,
            },
        });
        const existingKeys = new Set(existing.map(buildStoreReviewDuplicateKey));

        const toInsert = [];
        let skipped = 0;
        const errors = [];

        for (let i = 0; i < rows.length; i++) {
            const rowNum = i + 2;
            const normalized = normalizeRow(rows[i], columnMap);
            const rating = parseInt(normalized.rating, 10);

            if (!normalized.comment) {
                errors.push(`Row ${rowNum}: Review body is required.`);
                skipped++;
                continue;
            }

            if (isNaN(rating) || rating < 1 || rating > 5) {
                errors.push(`Row ${rowNum}: Rating must be between 1 and 5.`);
                skipped++;
                continue;
            }

            const email = (normalized.email || "").toLowerCase();

            const mediaUrls = normalized.mediaUrls
                ? normalized.mediaUrls.split(",").map((u) => u.trim()).filter(Boolean)
                : [];

            const parsedDate = normalized.reviewDate ? new Date(normalized.reviewDate) : null;
            const validDate = parsedDate && !isNaN(parsedDate.getTime()) ? parsedDate : null;
            const helpfulCount = parseInt(normalized.helpfulCount, 10);
            const reviewData = {
                shopDomain,
                productId: STORE_REVIEW_PRODUCT_ID,
                productTitle,
                name: normalized.name || "",
                email,
                rating,
                title: normalized.title || "",
                comment: normalized.comment,
                orderId: normalized.orderId || null,
                publicReply: normalized.publicReply || null,
                mediaUrls,
                privateNote: normalized.privateNote || null,
                reason: normalized.reason || null,
                helpfulCount: Number.isNaN(helpfulCount) ? 0 : helpfulCount,
                status,
                source: "import",
                importedFrom: storeImportedFrom,
                ...(validDate ? { createdAt: validDate } : {}),
            };

            const duplicateKey = buildStoreReviewDuplicateKey(reviewData);
            if (existingKeys.has(duplicateKey)) {
                skipped++;
                continue;
            }

            toInsert.push(reviewData);
            existingKeys.add(duplicateKey);
        }

        if (toInsert.length > 0) {
            await db.review.createMany({ data: toInsert });
        }

        return { imported: toInsert.length, skipped, errors, productIds: [] };
    },
};

