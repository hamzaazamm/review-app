import { setWidgetStylesMetafield } from "@/graphql/mutations/metafield.server";
import { fetchShopId } from "@/graphql/queries/shop.server";
import { brandingService } from "@/services/branding.service";
import { WIDGET_BEHAVIOR_KEY_MAP, WIDGET_STYLE_KEY_MAP } from "@/utils/constants/metafields";

export async function syncWidgetMetafields(admin, shopDomain, handle) {
  const styleMetafieldKey = WIDGET_STYLE_KEY_MAP[handle];
  const behaviorMetafieldKey = WIDGET_BEHAVIOR_KEY_MAP[handle];
  if (!styleMetafieldKey && !behaviorMetafieldKey) return;

  const shopGid = await fetchShopId(admin);
  if (!shopGid) return;

  const writes = [];
  if (styleMetafieldKey) {
    writes.push(
      brandingService
        .getEffectiveStyles(shopDomain, handle)
        .then((styles) => setWidgetStylesMetafield(admin, shopGid, styleMetafieldKey, styles)),
    );
  }
  if (behaviorMetafieldKey) {
    writes.push(
      brandingService
        .getEffectiveBehavior(shopDomain, handle)
        .then((beh) => setWidgetStylesMetafield(admin, shopGid, behaviorMetafieldKey, beh)),
    );
  }
  await Promise.all(writes);
}
