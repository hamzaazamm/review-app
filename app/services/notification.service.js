import { shopNotificationSettingsRepository } from "@/repositories/shop-notification-settings.repository";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { buildNewReviewHtml, buildNegativeReviewHtml, getAdminNotifConfigForShop, getActiveNotifEmails, thresholdMatchesRating } from "@/utils/helpers/notifications";
import { buildSmtpTransport } from "@/utils/server/smtp";

async function sendNotifEmail(transport, shop, toEmails, subject, html) {
    if (!toEmails.length) return;
    const from = `"${shop.smtpFromName || shop.shopName || "Spark Reviews"}" <${shop.smtpFromEmail || shop.smtpUser}>`;
    await transport.sendMail({ from, to: toEmails.join(", "), subject, html });
}

export const notificationService = {
    async notifyAfterReviewCreated(shopDomain, review) {
        try {
            const [shop, notifSettings] = await Promise.all([
                shopSettingsRepository.getByShop(shopDomain),
                shopNotificationSettingsRepository.getByShop(shopDomain),
            ]);
            if (!shop) return;

            const transport = buildSmtpTransport(shop);
            if (!transport) return;

            const config = getAdminNotifConfigForShop(notifSettings);
            const shopName = shop.shopName || shopDomain;
            const mainEmails = getActiveNotifEmails(config.email1, config.email2, config.email3);

            if (config.notifNewReview && mainEmails.length > 0) {
                await sendNotifEmail(
                    transport,
                    shop,
                    mainEmails,
                    `New review on ${shopName}`,
                    buildNewReviewHtml(review, shopName)
                );
            }

            if (thresholdMatchesRating(config.notifNegativeThreshold, review.rating)) {
                const negEmails = config.notifNegativeAltEnabled
                    ? getActiveNotifEmails(config.negativeEmail1, config.negativeEmail2, config.negativeEmail3)
                    : mainEmails;

                if (negEmails.length > 0) {
                    await sendNotifEmail(
                        transport,
                        shop,
                        negEmails,
                        `Negative review (${review.rating}★) on ${shopName}`,
                        buildNegativeReviewHtml(review, shopName)
                    );
                }
            }
        } catch (err) {
            console.error("[notificationService] Failed to send admin notification:", err.message);
        }
    },
};
