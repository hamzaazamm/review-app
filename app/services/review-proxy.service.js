import { Buffer } from "node:buffer";
import db from "@/db.server";
import { normalizeBlockedKeywords } from "@/utils/helpers/moderation";
import { reviewRequestRepository } from "@/repositories/review-request.repository";
import { brandingService } from "@/services/branding.service";
import { notificationService } from "@/services/notification.service";
import { uploadReviewImagesToShopifyFiles } from "@/services/review-media-upload.service";
import { unauthenticated } from "@/shopify.server";
import {
    REVIEW_PROXY_EMAIL_REGEX,
    REVIEW_PROXY_GIF_RESPONSE_HEADERS,
    REVIEW_PROXY_LIVE_THEME_QUERY,
    REVIEW_PROXY_LIST_SELECT,
    REVIEW_PROXY_MAX_IMAGE_UPLOADS,
    REVIEW_PROXY_ORDER_BY,
    REVIEW_PROXY_SHOP_SETTINGS_SELECT,
    REVIEW_PROXY_SINGLE_SELECT,
    REVIEW_PROXY_TRANSPARENT_GIF_BASE64,
} from "@/utils/constants/reviewProxy";
import { ALLOWED_STATUSES, REVIEW_SOURCES } from "@/utils/constants/reviews";
import {
    averageRating,
    clampInt,
    normalizeProductId,
    numericThemeId,
    proxyPagination,
    ratingBreakdown,
} from "@/utils/helpers/reviewProxy";
import { hashToken } from "@/utils/server/crypto";

const TRANSPARENT_GIF = Buffer.from(REVIEW_PROXY_TRANSPARENT_GIF_BASE64, "base64");

export async function getReviews(url) {
    const shop = url.searchParams.get("shop");
    const productId = url.searchParams.get("product_id");
    const status = url.searchParams.get("status") || "published";
    const sortParam = url.searchParams.get("sort") || "newest";
    const ratingParam = url.searchParams.get("rating");
    const searchParam = url.searchParams.get("search")?.trim();
    const { limit, page, skip } = proxyPagination(url);

    if (!shop) return Response.json({ error: "Missing shop param" }, { status: 400 });

    if (status !== "published") {
        return Response.json({ error: "Only published reviews are available from the storefront proxy." }, { status: 400 });
    }

    const where = { shopDomain: shop };
    if (status !== "all") where.status = status;
    if (productId) where.productId = productId;
    if (ratingParam) {
        const ratingInt = parseInt(ratingParam, 10);
        if (ratingInt >= 1 && ratingInt <= 5) where.rating = ratingInt;
    }
    if (searchParam) {
        where.OR = [
            { title: { contains: searchParam, mode: "insensitive" } },
            { comment: { contains: searchParam, mode: "insensitive" } },
            { name: { contains: searchParam, mode: "insensitive" } },
        ];
    }

    const [reviews, totalCount, agg, breakdownRaw] = await Promise.all([
        db.review.findMany({
            where,
            orderBy: REVIEW_PROXY_ORDER_BY[sortParam] ?? { createdAt: "desc" },
            take: limit,
            skip,
            select: REVIEW_PROXY_LIST_SELECT,
        }),
        db.review.count({ where }),
        db.review.aggregate({ where, _avg: { rating: true } }),
        db.review.groupBy({
            by: ["rating"],
            where,
            _count: { rating: true },
            orderBy: { rating: "desc" },
        }),
    ]);

    return Response.json({
        reviews,
        totalCount,
        averageRating: averageRating(agg._avg.rating),
        breakdown: ratingBreakdown(breakdownRaw),
        pagination: { page, limit, totalPages: Math.ceil(totalCount / limit) },
    });
}

export async function getStats(url) {
    const shop = url.searchParams.get("shop");
    const productId = url.searchParams.get("product_id");

    if (!shop) return Response.json({ error: "Missing shop param" }, { status: 400 });

    const where = { shopDomain: shop, status: "published" };
    if (productId) where.productId = productId;

    const [agg, breakdownRaw, total] = await Promise.all([
        db.review.aggregate({ where, _avg: { rating: true } }),
        db.review.groupBy({
            by: ["rating"],
            where,
            _count: { rating: true },
            orderBy: { rating: "desc" },
        }),
        db.review.count({ where }),
    ]);

    return Response.json({
        averageRating: averageRating(agg._avg.rating),
        totalCount: total,
        breakdown: ratingBreakdown(breakdownRaw),
    });
}

export async function getSingleReview(url) {
    const shop = url.searchParams.get("shop");
    const id = url.searchParams.get("id");

    if (!shop) return Response.json({ error: "Missing shop param" }, { status: 400 });
    if (!id) return Response.json({ error: "Missing id param" }, { status: 400 });

    const review = await db.review.findFirst({
        where: { id, shopDomain: shop },
        select: REVIEW_PROXY_SINGLE_SELECT,
    });

    if (!review) return Response.json({ error: "Review not found" }, { status: 404 });

    return Response.json({ review });
}

export async function getStyles(url) {
    const shop = url.searchParams.get("shop");
    if (!shop) return Response.json({ error: "Missing shop param" }, { status: 400 });

    const styles = await brandingService.getEffectiveStyles(shop, "floating-review-tab");
    return Response.json({ styles });
}

async function validateReviewRequestToken({ shop, productId, reviewToken }) {
    if (!reviewToken) {
        return { reviewReq: null };
    }

    const tokenHash = hashToken(reviewToken);
    const reviewReq = await reviewRequestRepository.findByTokenHash(tokenHash);

    if (!reviewReq) {
        return {
            error: Response.json({ error: "Invalid review request token." }, { status: 400 }),
        };
    }

    if (
        reviewReq.shopDomain !== shop ||
        normalizeProductId(reviewReq.productId) !== normalizeProductId(productId)
    ) {
        return {
            error: Response.json(
                { error: "Review token does not match this store or product." },
                { status: 403 }
            ),
        };
    }

    if (reviewReq.status === "reviewed" || reviewReq.reviewId) {
        return {
            error: Response.json(
                { error: "A review has already been submitted for this request." },
                { status: 409 }
            ),
        };
    }

    if (reviewReq.status === "expired" || new Date(reviewReq.expiresAt) <= new Date()) {
        await reviewRequestRepository.updateStatus(reviewReq.id, "expired").catch(() => null);
        return {
            error: Response.json({ error: "This review request link has expired." }, { status: 410 }),
        };
    }

    if (["failed", "skipped"].includes(reviewReq.status)) {
        return {
            error: Response.json({ error: "This review request link is no longer active." }, { status: 410 }),
        };
    }

    if (!["sent", "viewed", "clicked"].includes(reviewReq.status)) {
        return {
            error: Response.json(
                { error: "This review request is not ready yet. Please use the link from the email." },
                { status: 409 }
            ),
        };
    }

    const existingTokenReview = await db.review.findFirst({
        where: {
            OR: [
                { reviewRequestId: reviewReq.id },
                {
                    shopDomain: shop,
                    orderId: reviewReq.orderId,
                    productId: normalizeProductId(productId),
                    email: reviewReq.customerEmail,
                },
            ],
        },
        select: { id: true },
    });

    if (existingTokenReview) {
        await reviewRequestRepository.markReviewed(reviewReq.id, existingTokenReview.id).catch(() => null);
        return {
            error: Response.json(
                { error: "A review already exists for this order and product." },
                { status: 409 }
            ),
        };
    }

    return { reviewReq };
}

function validateCreateReviewBody(body) {
    const {
        shop,
        product_id,
        name,
        email,
        rating,
        comment,
        title,
        require_title,
        require_consent,
        consent,
        min_review_length,
    } = body;

    const titleRequired = require_title === true || require_title === "true";
    const consentRequired = require_consent === true || require_consent === "true";
    const minReviewLength = clampInt(min_review_length, 1, 500, 1);
    const errors = {};

    if (!shop) errors.shop = "Missing shop";
    if (!product_id) errors.productId = "Missing product_id";
    if (!name?.trim()) errors.name = "Name is required";
    if (!email?.trim()) errors.email = "Email is required";
    if (!comment?.trim()) errors.comment = "Comment is required";
    if (comment?.trim() && comment.trim().length < minReviewLength) {
        errors.comment = `Review must be at least ${minReviewLength} characters`;
    }
    if (titleRequired && !title?.trim()) errors.title = "Title is required";
    if (consentRequired && consent !== "true") errors.consent = "Consent is required";

    const ratingNum = parseInt(rating, 10);
    if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
        errors.rating = "Rating must be between 1 and 5";
    }

    if (email?.trim() && !REVIEW_PROXY_EMAIL_REGEX.test(email)) {
        errors.email = "Invalid email format";
    }

    return { errors, ratingNum };
}

function resolveReviewStatus(shopRecord, ratingNum, comment) {
    const autoPublish = shopRecord?.moderationMode === "auto_publish";
    const minRating = shopRecord?.minRatingToPublish ?? 1;
    let status = autoPublish && ratingNum >= minRating ? "published" : "pending";

    const keywords = normalizeBlockedKeywords(shopRecord?.blockedKeywords ?? "").split("\n").filter(Boolean);
    if (keywords.length > 0 && keywords.some((keyword) => comment.trim().toLowerCase().includes(keyword))) {
        status = "pending";
    }

    return status;
}

async function uploadReviewMedia(shop, imageFiles) {
    if (imageFiles.length === 0) return [];

    try {
        const { admin } = await unauthenticated.admin(shop);
        return await uploadReviewImagesToShopifyFiles(admin, imageFiles);
    } catch (err) {
        console.error("[ReviewProxy] Image upload failed:", err);
        throw err;
    }
}

export async function createReview(body, files = []) {
    const {
        shop,
        product_id,
        product_title,
        name,
        email,
        comment,
        title,
        url,
        review_token,
    } = body;

    const { errors, ratingNum } = validateCreateReviewBody(body);
    if (Object.keys(errors).length > 0) {
        return Response.json({ error: "Validation failed", errors }, { status: 422 });
    }

    const imageFiles = files.slice(0, REVIEW_PROXY_MAX_IMAGE_UPLOADS);
    const invalidFile = imageFiles.find((file) => !file.type?.startsWith("image/"));
    if (invalidFile) {
        return Response.json({ error: "Only image uploads are supported." }, { status: 422 });
    }

    const normalizedProductId = normalizeProductId(product_id);

    const [shopRecord, productRecord] = await Promise.all([
        db.shop.findUnique({
            where: { shopDomain: shop },
            select: REVIEW_PROXY_SHOP_SETTINGS_SELECT,
        }),
        db.productSettings.findUnique({
            where: { shopDomain_productId: { shopDomain: shop, productId: normalizedProductId } },
        }),
    ]);

    if (shopRecord?.reviewsEnabled === false) {
        return Response.json({ error: "Reviews are disabled for this store." }, { status: 403 });
    }

    if (productRecord?.status === "inactive" || productRecord?.status === "disabled") {
        return Response.json({ error: "Reviews are disabled for this product." }, { status: 403 });
    }

    const tokenValidation = await validateReviewRequestToken({
        shop,
        productId: normalizedProductId,
        reviewToken: review_token,
    });
    if (tokenValidation.error) return tokenValidation.error;

    const reviewReq = tokenValidation.reviewReq;
    const isTokenVerified = Boolean(reviewReq);

    if (shopRecord?.verifiedBuyersOnly && !isTokenVerified) {
        return Response.json({ error: "Only verified buyers can leave reviews for this store." }, { status: 403 });
    }

    if (shopRecord?.allowDuplicateReviews === false) {
        const existing = await db.review.findFirst({
            where: {
                shopDomain: shop,
                productId: normalizedProductId,
                email: email.trim().toLowerCase(),
            },
            select: { id: true },
        });
        if (existing) {
            return Response.json({ error: "You have already reviewed this product." }, { status: 409 });
        }
    }

    const shopMinLength = shopRecord?.minReviewLength ?? 0;
    if (shopMinLength > 0 && comment.trim().length < shopMinLength) {
        return Response.json(
            { error: `Review must be at least ${shopMinLength} characters.` },
            { status: 400 }
        );
    }

    let mediaUrls = [];
    try {
        mediaUrls = await uploadReviewMedia(shop, imageFiles);
    } catch (err) {
        return Response.json(
            { error: err?.message || "Image upload failed. Please try again." },
            { status: 502 }
        );
    }

    const review = await db.review.create({
        data: {
            shopDomain: shop,
            productId: normalizedProductId,
            productTitle: product_title ?? "",
            name: name.trim(),
            email: isTokenVerified ? reviewReq.customerEmail : email.trim().toLowerCase(),
            rating: ratingNum,
            comment: comment.trim(),
            status: resolveReviewStatus(shopRecord, ratingNum, comment),
            title: title?.trim() || "",
            url: url ? url.trim() : null,
            mediaUrls,
            isVerifiedBuyer: isTokenVerified,
            isAuthenticated: isTokenVerified,
            reviewRequestId: reviewReq?.id ?? null,
            orderId: reviewReq?.orderId ?? null,
            source: isTokenVerified ? REVIEW_SOURCES.REQUEST : REVIEW_SOURCES.ORGANIC,
        },
    });

    if (reviewReq) {
        await reviewRequestRepository.markReviewed(reviewReq.id, review.id).catch((err) =>
            console.warn("[ReviewProxy] markReviewed failed:", err.message)
        );
    }

    notificationService.notifyAfterReviewCreated(shop, review).catch((err) =>
        console.error("[notifications] admin notification failed:", err)
    );

    return Response.json({ success: true, reviewId: review.id }, { status: 201 });
}

export async function updateReviewStatus(body) {
    const { id, shop, status } = body;

    if (!id || !shop) return Response.json({ error: "Missing id or shop" }, { status: 400 });

    if (!ALLOWED_STATUSES.includes(status)) {
        return Response.json(
            { error: `Invalid status. Allowed: ${ALLOWED_STATUSES.join(", ")}` },
            { status: 400 }
        );
    }

    const existing = await db.review.findFirst({ where: { id, shopDomain: shop } });
    if (!existing) return Response.json({ error: "Review not found" }, { status: 404 });

    const updated = await db.review.update({
        where: { id },
        data: { status },
        select: { id: true, status: true, updatedAt: true },
    });

    return Response.json({ success: true, review: updated });
}

export async function deleteReview(url) {
    const id = url.searchParams.get("id");
    const shop = url.searchParams.get("shop");

    if (!id || !shop) return Response.json({ error: "Missing id or shop param" }, { status: 400 });

    const existing = await db.review.findFirst({ where: { id, shopDomain: shop } });
    if (!existing) return Response.json({ error: "Review not found" }, { status: 404 });

    await db.review.delete({ where: { id } });
    return Response.json({ success: true, message: "Review deleted" });
}

async function getLiveThemeNumericId(shopDomain) {
    try {
        const { admin } = await unauthenticated.admin(shopDomain);
        const response = await admin.graphql(REVIEW_PROXY_LIVE_THEME_QUERY);
        const data = await response.json();
        const themes = data?.data?.themes?.nodes || [];
        const liveTheme = themes.find((theme) => theme.role === "MAIN");
        return numericThemeId(liveTheme?.id);
    } catch (err) {
        console.warn("[ReviewProxy] Could not resolve live theme for review redirect:", err.message);
        return null;
    }
}

export async function trackOpen(url) {
    const rawToken = url.searchParams.get("token");

    if (rawToken) {
        try {
            const tokenHash = hashToken(rawToken);
            const req = await reviewRequestRepository.findByTokenHash(tokenHash);
            if (req && req.status === "sent") {
                await reviewRequestRepository.markViewed(req.id).catch(() => null);
            }
        } catch (err) {
            console.error("[ReviewProxy] open tracking error:", err.message);
        }
    }

    return new Response(TRANSPARENT_GIF, { status: 200, headers: REVIEW_PROXY_GIF_RESPONSE_HEADERS });
}

export async function trackClick(url) {
    const rawToken = url.searchParams.get("token");
    if (!rawToken) return Response.json({ error: "Missing token" }, { status: 400 });

    try {
        const tokenHash = hashToken(rawToken);
        const req = await reviewRequestRepository.findByTokenHash(tokenHash);
        const fallbackShop = url.searchParams.get("shop");

        if (!req) {
            return fallbackShop
                ? Response.redirect(`https://${fallbackShop}`, 302)
                : Response.redirect("/", 302);
        }

        if (["sent", "viewed"].includes(req.status)) {
            await reviewRequestRepository.markClicked(req.id).catch(() => null);
        }

        const liveThemeId = await getLiveThemeNumericId(req.shopDomain);
        const redirectUrl = new URL(
            req.productHandle ? `/products/${req.productHandle}` : "/",
            `https://${req.shopDomain}`
        );
        if (req.productHandle) {
            redirectUrl.searchParams.set("review_token", rawToken);
        }
        if (liveThemeId) {
            redirectUrl.searchParams.set("preview_theme_id", liveThemeId);
        }

        return Response.redirect(redirectUrl.toString(), 302);
    } catch (err) {
        console.error("[ReviewProxy] click tracking error:", err.message);
        return Response.redirect("/", 302);
    }
}
