import {
    createReview,
    deleteReview,
    getReviews,
    getSingleReview,
    getStats,
    getStyles,
    trackClick,
    trackOpen,
    updateReviewStatus,
} from "@/services/review-proxy.service";
import {
    REVIEW_PROXY_DEFAULT_ACTION_TYPE,
    REVIEW_PROXY_DEFAULT_GET_TYPE,
    REVIEW_PROXY_GET_TYPES,
    REVIEW_PROXY_POST_TYPES,
    REVIEW_PROXY_PUT_TYPES,
} from "@/utils/constants/reviewProxy";
import { parseReviewProxyPayload } from "@/utils/helpers/reviewProxy";

export async function loader({ request }) {
    const url = new URL(request.url);
    const type = url.searchParams.get("type") || REVIEW_PROXY_DEFAULT_GET_TYPE;

    try {
        switch (type) {
            case "reviews": return await getReviews(url);
            case "stats": return await getStats(url);
            case "single": return await getSingleReview(url);
            case "styles": return await getStyles(url);
            case "open": return await trackOpen(url);
            case "click": return await trackClick(url);
            default:
                return Response.json(
                    { error: `Unknown type "${type}". Allowed: ${REVIEW_PROXY_GET_TYPES.join(", ")}` },
                    { status: 400 }
                );
        }
    } catch (err) {
        console.error(`[ReviewProxy] GET error (type=${type}):`, err);
        return Response.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function action({ request }) {
    const method = request.method.toUpperCase();
    const url = new URL(request.url);
    const type = url.searchParams.get("type") || REVIEW_PROXY_DEFAULT_ACTION_TYPE;

    try {
        if (method === "DELETE") {
            return await deleteReview(url);
        }

        let body;
        let files = [];
        try {
            const parsed = await parseReviewProxyPayload(request);
            body = parsed.body;
            files = parsed.files;
        } catch {
            return Response.json({ error: "Invalid request body" }, { status: 400 });
        }

        if (method === "POST") {
            switch (type) {
                case "create": return await createReview(body, files);
                default:
                    return Response.json(
                        { error: `Unknown type "${type}" for POST. Allowed: ${REVIEW_PROXY_POST_TYPES.join(", ")}` },
                        { status: 400 }
                    );
            }
        }

        if (method === "PUT") {
            switch (type) {
                case "update-status": return await updateReviewStatus(body);
                default:
                    return Response.json(
                        { error: `Unknown type "${type}" for PUT. Allowed: ${REVIEW_PROXY_PUT_TYPES.join(", ")}` },
                        { status: 400 }
                    );
            }
        }

        return Response.json({ error: "Method not allowed" }, { status: 405 });
    } catch (err) {
        console.error(`[ReviewProxy] ${method} error (type=${type}):`, err);
        return Response.json({ error: "Internal server error" }, { status: 500 });
    }
}
