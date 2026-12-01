export const REVIEW_PROXY_DEFAULT_GET_TYPE = "reviews";
export const REVIEW_PROXY_DEFAULT_ACTION_TYPE = "create";

export const REVIEW_PROXY_GET_TYPES = ["reviews", "stats", "single", "styles", "open", "click"];
export const REVIEW_PROXY_POST_TYPES = ["create"];
export const REVIEW_PROXY_PUT_TYPES = ["update-status"];

export const REVIEW_PROXY_ORDER_BY = {
    newest: { createdAt: "desc" },
    oldest: { createdAt: "asc" },
    highest: { rating: "desc" },
    lowest: { rating: "asc" },
};

export const REVIEW_PROXY_LIST_SELECT = {
    id: true,
    name: true,
    rating: true,
    comment: true,
    productTitle: true,
    createdAt: true,
    title: true,
    url: true,
    status: true,
    publicReply: true,
    isVerifiedBuyer: true,
    isAuthenticated: true,
    mediaUrls: true,
};

export const REVIEW_PROXY_SINGLE_SELECT = {
    id: true,
    name: true,
    rating: true,
    comment: true,
    productTitle: true,
    createdAt: true,
    title: true,
    url: true,
    status: true,
    productId: true,
    publicReply: true,
    isVerifiedBuyer: true,
    isAuthenticated: true,
};

export const REVIEW_PROXY_SHOP_SETTINGS_SELECT = {
    moderationMode: true,
    minRatingToPublish: true,
    reviewsEnabled: true,
    blockedKeywords: true,
    verifiedBuyersOnly: true,
    allowDuplicateReviews: true,
    minReviewLength: true,
};

export const REVIEW_PROXY_MAX_LIMIT = 100;
export const REVIEW_PROXY_DEFAULT_LIMIT = 20;
export const REVIEW_PROXY_MAX_IMAGE_UPLOADS = 5;
export const REVIEW_PROXY_PRODUCT_GID_PREFIX = "gid://shopify/Product/";
export const REVIEW_PROXY_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const REVIEW_PROXY_TRANSPARENT_GIF_BASE64 =
    "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export const REVIEW_PROXY_GIF_RESPONSE_HEADERS = {
    "Content-Type": "image/gif",
    "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    "Pragma": "no-cache",
    "Expires": "0",
};

export const REVIEW_PROXY_LIVE_THEME_QUERY = `#graphql
    query GetLiveThemeForReviewRedirect {
        themes(first: 10) {
            nodes {
                id
                role
            }
        }
    }
`;
