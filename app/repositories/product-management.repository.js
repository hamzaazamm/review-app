import db from "@/db.server";

export const productManagementRepository = {

    async getProductSettingsByShop(shop) {
        return db.productSettings.findMany({
            where: { shopDomain: shop },
        });
    },

    async upsertProductStatus(shop, productId, status) {
        return db.productSettings.upsert({
            where: {
                shopDomain_productId: { shopDomain: shop, productId },
            },
            update: { status },
            create: { shopDomain: shop, productId, status },
        });
    },

    getProductSettings: (shop, productId) =>
        db.productSettings.findUnique({
            where: { shopDomain_productId: { shopDomain: shop, productId } },
        }),

    upsertProductSettings: (shop, productId, data) =>
        db.productSettings.upsert({
            where: { shopDomain_productId: { shopDomain: shop, productId } },
            update: data,
            create: { shopDomain: shop, productId, ...data },
        }),

};
