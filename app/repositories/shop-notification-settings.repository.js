import db from "@/db.server";
import { NOTIF_DEFAULTS } from "@/utils/constants/notifications";

export const shopNotificationSettingsRepository = {
    async getByShop(shopDomain) {
        return db.shopNotificationSettings.upsert({
            where: { shopDomain },
            update: {},
            create: {
                shopDomain,
                notifNewReview: NOTIF_DEFAULTS.notifNewReview,
                notifCopyToCustomerEmail: NOTIF_DEFAULTS.notifCopyToCustomerEmail,
                notifNegativeThreshold: NOTIF_DEFAULTS.notifNegativeThreshold,
                notifNegativeAltEnabled: NOTIF_DEFAULTS.notifNegativeAltEnabled,
            },
        });
    },

    async update(shopDomain, data) {
        return db.shopNotificationSettings.upsert({
            where: { shopDomain },
            update: data,
            create: { shopDomain, ...data },
        });
    },
};
