import db from "@/db.server";

export const shopSettingsRepository = {
  async getByShop(shopDomain) {
    return db.shop.findUnique({ where: { shopDomain } });
  },

  async update(shopDomain, data) {
    return db.shop.update({ where: { shopDomain }, data });
  },

  async upsert(shopDomain, accessToken, extraData = {}) {
    return db.shop.upsert({
      where: { shopDomain },
      update: { accessToken, uninstalledAt: null, ...extraData },
      create: { shopDomain, accessToken, ...extraData },
    });
  },
};
