import { authenticate } from "@/shopify.server";
import db from "@/db.server";
import { createHash } from "crypto";

export const action = async ({ request }) => {
    const { shop, topic, payload } = await authenticate.webhook(request);

    switch (topic) {
        case "CUSTOMERS_DATA_REQUEST": {
            console.log(`[GDPR] ${topic} received for ${shop}`, {
                customerId: payload?.customer?.id,
                email: payload?.customer?.email,
            });
            // Portability request — no deletion required; merchant fulfils via Shopify admin.
            break;
        }

        case "CUSTOMERS_REDACT": {
            const email = payload?.customer?.email?.toLowerCase();
            console.log(`[GDPR] ${topic} received for ${shop}`, { email });

            if (email) {
                const anonymizedEmail = `redacted_${createHash("sha256").update(email).digest("hex").slice(0, 16)}@redacted.invalid`;

                await Promise.all([
                    db.review.updateMany({
                        where: { shopDomain: shop, email },
                        data: { email: anonymizedEmail, name: "Anonymized User", privateNote: null },
                    }),
                    db.emailQueue.deleteMany({
                        where: { shopDomain: shop, toEmail: email },
                    }),
                    db.coupon.deleteMany({
                        where: { shopDomain: shop, review: { email } },
                    }),
                ]);
            }
            break;
        }

        case "SHOP_REDACT": {
            console.log(`[GDPR] ${topic} received for ${shop}`);

            await db.$transaction([
                db.coupon.deleteMany({ where: { shopDomain: shop } }),
                db.emailTemplate.deleteMany({ where: { shopDomain: shop } }),
                db.productSettings.deleteMany({ where: { shopDomain: shop } }),
                db.emailQueue.deleteMany({ where: { shopDomain: shop } }),
                db.review.deleteMany({ where: { shopDomain: shop } }),
                db.shop.deleteMany({ where: { shopDomain: shop } }),
                db.session.deleteMany({ where: { shop } }),
            ]);
            break;
        }

        default:
            console.warn(`[GDPR] Unhandled compliance topic: ${topic}`);
    }

    return new Response();
};
