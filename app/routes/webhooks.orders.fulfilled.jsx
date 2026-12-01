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
            trigger: "fulfilled",
        });
        if (row) {
            console.log("[webhook:orders.fulfilled] queued review request", {
                shop,
                orderId: payload.id,
                queueId: row.id,
            });
        }
    } catch (err) {
        console.error("[webhook:orders.fulfilled] queueReviewRequest failed:", err.message);
    }

    return new Response(null, { status: 200 });
};
