function splitCsvLine(line) {
    const result = [];
    let current = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"' && inQuotes && line[i + 1] === '"') {
            current += '"';
            i++;
        } else if (ch === '"') {
            inQuotes = !inQuotes;
        } else if (ch === "," && !inQuotes) {
            result.push(current);
            current = "";
        } else {
            current += ch;
        }
    }
    result.push(current);
    return result;
}

export function parseCsv(text) {
    const lines = text
        .replace(/\r\n/g, "\n")
        .replace(/\r/g, "\n")
        .trim()
        .split("\n");
    if (lines.length < 2) return [];
    const headers = splitCsvLine(lines[0]).map((h) => h.trim().toLowerCase());
    return lines
        .slice(1)
        .filter((l) => l.trim())
        .map((line) => {
            const values = splitCsvLine(line);
            return Object.fromEntries(headers.map((h, i) => [h, (values[i] ?? "").trim()]));
        });
}

export function detectFormat(headers) {
    const h = headers.map((x) => x.toLowerCase().replace(/\s+/g, "_"));
    if (h.some((x) => ["product_yotpo_id", "yotpo_product_id", "review_score"].includes(x)))
        return "yotpo";
    if (
        h.some((x) => ["product_handle", "reviewer_name", "reviewer_email", "star_rating"].includes(x))
    )
        return "judgeme";
    return "generic";
}

const FORMAT_MAP = {
    generic: {
        productId: ["productid", "product_id"],
        productTitle: ["producttitle", "product_title"],
        name: ["name"],
        email: ["email"],
        rating: ["rating"],
        title: ["title"],
        comment: ["comment", "body"],
    },
    judgeme: {
        productId: ["product_handle"],
        productTitle: ["product_title", "product_name"],
        name: ["reviewer_name", "author"],
        email: ["reviewer_email", "email"],
        rating: ["star_rating", "rating"],
        title: ["review_title", "title"],
        comment: ["review_body", "body"],
    },
    yotpo: {
        productId: ["product_yotpo_id", "yotpo_product_id"],
        productTitle: ["product_title"],
        name: ["display_name", "user_display_name"],
        email: ["email", "user_email"],
        rating: ["review_score", "score"],
        title: ["review_title", "title"],
        comment: ["review_content", "content", "body"],
    },
};

export function mapRow(row, format) {
    const mapping = FORMAT_MAP[format] ?? FORMAT_MAP.generic;
    const get = (keys) => {
        for (const k of keys) {
            if (row[k] !== undefined && row[k] !== "") return row[k];
        }
        return "";
    };

    const productId = get(mapping.productId);
    const email = get(mapping.email);
    if (!productId || !email) return null;

    return {
        productId,
        productTitle: get(mapping.productTitle),
        name: get(mapping.name),
        email,
        rating: get(mapping.rating),
        title: get(mapping.title),
        comment: get(mapping.comment),
    };
}

const EXPORT_COLS = [
    "id",
    "productId",
    "productTitle",
    "name",
    "email",
    "rating",
    "title",
    "comment",
    "status",
    "source",
    "isVerifiedBuyer",
    "publicReply",
    "createdAt",
];

export function generateCsv(reviews) {
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = reviews.map((r) => EXPORT_COLS.map((c) => esc(r[c])).join(","));
    return [EXPORT_COLS.join(","), ...rows].join("\n");
}

// Column-mapping layer for the import pipeline
export const IMPORT_FIELDS = [
    { key: "name", label: "Reviewer Name", required: false },
    { key: "email", label: "Reviewer Email", required: false },
    { key: "rating", label: "Rating (1-5)", required: true },
    { key: "title", label: "Review Title", required: false },
    { key: "comment", label: "Review Body", required: true },
    { key: "reviewDate", label: "Review Date", required: false },
    { key: "publicReply", label: "Public Reply", required: false },
    { key: "mediaUrls", label: "Picture URLs (comma-sep.)", required: false },
    { key: "ipAddress", label: "IP Address", required: false },
];

const COLUMN_ALIASES = {
    productHandle: [
        "product_handle", "producthandle", "handle",
        "product_id", "productid", "product_url", "producturl",
        "product_link", "productlink", "url", "link", "sku",
        "product_yotpo_id", "yotpo_product_id",
    ],
    name: [
        "name", "reviewer_name", "author", "display_name",
        "user_display_name", "reviewer", "customer_name",
    ],
    email: ["email", "reviewer_email", "user_email", "customer_email"],
    rating: ["rating", "star_rating", "review_score", "score", "stars", "star_count"],
    title: ["title", "review_title", "subject", "headline"],
    comment: [
        "comment", "body", "review_body", "content", "review_content",
        "review_text", "text", "message", "description",
    ],
    reviewDate: [
        "date", "created_at", "review_date", "created_on",
        "submitted_at", "timestamp", "published_at",
    ],
    publicReply: [
        "public_reply", "reply", "response", "store_reply",
        "owner_reply", "seller_reply", "merchant_reply",
    ],
    mediaUrls: [
        "picture_urls", "images", "media_urls", "photos",
        "image_urls", "pictures", "attachments",
    ],
    ipAddress: ["ip", "ip_address", "reviewer_ip", "user_ip"],
};

export function buildAutoColumnMap(headers) {
    const normalized = headers.map((h) =>
        h.trim().toLowerCase().replace(/[\s-]+/g, "_")
    );
    const columnMap = {};
    for (const [field, aliases] of Object.entries(COLUMN_ALIASES)) {
        const idx = normalized.findIndex((h) => aliases.includes(h));
        if (idx !== -1) columnMap[field] = headers[idx];
    }
    return columnMap;
}

export function normalizeRow(row, columnMap) {
    const get = (field) => {
        const header = columnMap[field];
        return header ? String(row[header] ?? "").trim() : "";
    };
    return {
        productHandle: get("productHandle"),
        name: get("name"),
        email: get("email"),
        rating: get("rating"),
        title: get("title"),
        comment: get("comment"),
        reviewDate: get("reviewDate"),
        publicReply: get("publicReply"),
        mediaUrls: get("mediaUrls"),
        orderId: get("orderId"),
        helpfulCount: get("helpfulCount"),
        privateNote: get("privateNote"),
        reason: get("reason"),
        ipAddress: get("ipAddress"),
    };
}

export function getProductOptionLabel(product, identifierType) {
    const details = {
        handle: product.handle,
        url: product.handle ? `/products/${product.handle}` : "",
        id: product.id,
        sku: product.skus?.filter(Boolean).join(", "),
    };
    const detail = details[identifierType];
    return detail ? `${product.title} (${detail})` : product.title;
}

export function findProductByIdentifier(products, value, identifierType) {
    const raw = String(value || "").trim();
    const normalized = raw.toLowerCase();

    if (!raw) return null;

    if (identifierType === "id") {
        const numericId = raw.replace(/^gid:\/\/shopify\/Product\//, "");
        return products.find((p) => p.id === raw || p.id === numericId) ?? null;
    }

    if (identifierType === "handle") {
        return products.find((p) => p.handle?.toLowerCase() === normalized) ?? null;
    }

    if (identifierType === "url") {
        const handleFromUrl = raw.match(/\/products\/([^/?#\s]+)/)?.[1]?.toLowerCase();
        return handleFromUrl
            ? products.find((p) => p.handle?.toLowerCase() === handleFromUrl) ?? null
            : null;
    }

    if (identifierType === "sku") {
        return (
            products.find((p) => p.skus?.some((sku) => sku?.toLowerCase() === normalized)) ?? null
        );
    }

    return null;
}

export function downloadCsv(csv, filename = "export.csv") {
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

export function normalizeCsvFilename(filename, fallback = "reviews.csv") {
    const raw = String(filename || "").trim();
    const base = raw || fallback;
    const safe = base
        .replace(/[<>:"/\\|?*]/g, "-")
        .replace(/\s+/g, " ")
        .replace(/-+/g, "-")
        .trim();
    const withName = safe || fallback;

    return /\.csv$/i.test(withName) ? withName : `${withName}.csv`;
}

export function buildReviewsCsvFilename(kind = "export") {
    const safeKind = String(kind || "export")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    const timestamp = new Date()
        .toISOString()
        .replace(/\.\d{3}Z$/, "")
        .replace(/[:T]/g, "-");

    return `reviews-${safeKind || "export"}-${timestamp}.csv`;
}

