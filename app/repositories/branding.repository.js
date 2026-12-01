import db from "@/db.server";

export const brandingRepository = {
  getByShop: (shopDomain) =>
    db.brandingSettings.findUnique({ where: { shopDomain } }),

  upsert: (shopDomain, data) =>
    db.brandingSettings.upsert({
      where: { shopDomain },
      create: { shopDomain, ...data },
      update: data,
    }),

  reset: (shopDomain) =>
    db.brandingSettings.deleteMany({ where: { shopDomain } }),
};
