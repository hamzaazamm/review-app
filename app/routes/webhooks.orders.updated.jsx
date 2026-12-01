import { authenticate } from "@/shopify.server";
import { startEmailQueueScheduler } from "@/services/email-queue-scheduler.service";
import { queueReviewRequestFromOrderWebhook } from "@/services/order-review-request-webhook.service";

export const action = async ({ request }) => {
    const { shop, payload, admin } = await authenticate.webhook(request);
    startEmailQueueScheduler();

    await Promise.allSettled([
        queueReviewRequestFromOrderWebhook({
            shop,
            order: payload,
            admin,
            trigger: "delivered",
        }),
        queueReviewRequestFromOrderWebhook({
            shop,
            order: payload,
            admin,
            trigger: "archived",
        }),
    ]);

    return new Response(null, { status: 200 });
};
