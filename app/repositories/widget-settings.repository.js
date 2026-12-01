import db from "@/db.server";

export const widgetSettingsRepository = {
  getByShopAndHandle: (shopDomain, handle) =>
    db.widgetSettings.findUnique({
      where: { shopDomain_handle: { shopDomain, handle } },
    }),

  getByShop: (shopDomain) =>
    db.widgetSettings.findMany({ where: { shopDomain } }),

  upsert: (shopDomain, handle, data) =>
    db.widgetSettings.upsert({
      where: { shopDomain_handle: { shopDomain, handle } },
      create: { shopDomain, handle, ...data },
      update: data,
    }),
};
