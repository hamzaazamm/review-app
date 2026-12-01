import "@shopify/shopify-app-react-router/adapters/node";
import {
  ApiVersion,
  AppDistribution,
  shopifyApp,
} from "@shopify/shopify-app-react-router/server";
import { PrismaSessionStorage } from "@shopify/shopify-app-session-storage-prisma";
import prisma from "@/db.server";
import { enableStandardReviewDefinitions } from "@/graphql/mutations/metafield.server";
import { emailTemplateService } from "@/services/email-template.service";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { fetchShopName } from "@/graphql/queries/shop.server";

const shopify = shopifyApp({
  apiKey: process.env.SHOPIFY_API_KEY,
  apiSecretKey: process.env.SHOPIFY_API_SECRET || "",
  apiVersion: ApiVersion.October25,
  scopes: process.env.SCOPES?.split(","),
  appUrl: process.env.SHOPIFY_APP_URL || "",
  authPathPrefix: "/auth",
  sessionStorage: new PrismaSessionStorage(prisma),
  distribution: AppDistribution.AppStore,
  future: {
    expiringOfflineAccessTokens: true,
  },

  hooks: {
    afterAuth: async ({ admin, session }) => {
      const shopName = await fetchShopName(admin).catch(() => null);

      await shopSettingsRepository.upsert(session.shop, session.accessToken, shopName ? { shopName } : {});

      shopify.registerWebhooks({ session });
      enableStandardReviewDefinitions(admin).catch((err) =>
        console.warn("[afterAuth] enableStandardReviewDefinitions failed:", err.message)
      );
      emailTemplateService.getOrCreateDefaults(session.shop).catch((err) =>
        console.warn("[afterAuth] emailTemplateService.getOrCreateDefaults failed:", err.message)
      );
    },
  },

  ...(process.env.SHOP_CUSTOM_DOMAIN
    ? { customShopDomains: [process.env.SHOP_CUSTOM_DOMAIN] }
    : {}),
});

export default shopify;
export const apiVersion = ApiVersion.October25;
export const addDocumentResponseHeaders = shopify.addDocumentResponseHeaders;
export const authenticate = shopify.authenticate;
export const unauthenticated = shopify.unauthenticated;
export const login = shopify.login;
export const registerWebhooks = shopify.registerWebhooks;
export const sessionStorage = shopify.sessionStorage;
