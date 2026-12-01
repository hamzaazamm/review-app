import { authenticate } from "@/shopify.server";
import { startEmailQueueScheduler } from "@/services/email-queue-scheduler.service";
import { queueReviewRequestFromOrderWebhook } from "@/services/order-review-request-webhook.service";

export const action = async ({ request }) => {
    const { shop, payload, admin } = await authenticate.webhook(request);
    startEmailQueueScheduler();

    try {
        const row = await queueReviewRequestFromOrderWebhook({
            shop,
            order: payload,
            admin,
            trigger: "created",
        });
        if (row) {
            console.log("[webhook:orders.create] queued review request", {
                shop,
                orderId: payload.id,
                queueId: row.id,
            });
        }
    } catch (err) {
        console.error("[webhook:orders.create] queueReviewRequest failed:", err.message);
    }

    return new Response(null, { status: 200 });
};
