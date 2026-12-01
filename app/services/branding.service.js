import { brandingRepository } from "@/repositories/branding.repository";
import { widgetSettingsRepository } from "@/repositories/widget-settings.repository";
import {
  BRANDING_DEFAULTS,
  FLOATING_TAB_MODAL_DEFAULTS,
  WIDGET_BEHAVIOR_DEFAULTS,
  WIDGET_STYLE_FIELDS,
} from "@/utils/constants/branding";

export const brandingService = {
  getBranding: (shopDomain) => brandingRepository.getByShop(shopDomain),

  saveBranding: (shopDomain, data) => brandingRepository.upsert(shopDomain, data),

  getWidgetSettings: (shopDomain, handle) =>
    widgetSettingsRepository.getByShopAndHandle(shopDomain, handle),

  getAllWidgetSettings: (shopDomain) =>
    widgetSettingsRepository.getByShop(shopDomain),

  saveWidgetSettings: (shopDomain, handle, data) =>
    widgetSettingsRepository.upsert(shopDomain, handle, data),

  getEffectiveBehavior: async (shopDomain, handle) => {
    const widgetSettings = await widgetSettingsRepository.getByShopAndHandle(shopDomain, handle);
    const defaults = WIDGET_BEHAVIOR_DEFAULTS[handle] ?? {};
    return Object.keys(defaults).reduce(
      (acc, k) => ({ ...acc, [k]: (widgetSettings?.behavior ?? {})[k] ?? defaults[k] }),
      {},
    );
  },

  getEffectiveStyles: async (shopDomain, handle) => {
    const [branding, widgetSettings] = await Promise.all([
      brandingRepository.getByShop(shopDomain),
      widgetSettingsRepository.getByShopAndHandle(shopDomain, handle),
    ]);
    const d = BRANDING_DEFAULTS;
    const styleFields = WIDGET_STYLE_FIELDS[handle] ?? Object.keys(d);
    const ws = widgetSettings?.styles ?? {};
    const styles = {};
    for (const field of styleFields) {
      styles[field] = ws[field] ?? branding?.[field] ?? d[field];
    }
    if (handle === "floating-review-tab") {
      const md = FLOATING_TAB_MODAL_DEFAULTS;
      const overridePopupColors = (widgetSettings?.behavior ?? {}).overridePopupColors ?? false;
      styles.modalBgColor = overridePopupColors
        ? (ws.modalBgColor ?? md.modalBgColor)
        : (branding?.bgColor ?? BRANDING_DEFAULTS.bgColor);
      styles.modalAccentColor = overridePopupColors
        ? (ws.modalAccentColor ?? md.modalAccentColor)
        : (branding?.primaryColor ?? BRANDING_DEFAULTS.primaryColor);
      styles.modalTextColor = overridePopupColors
        ? (ws.modalTextColor ?? md.modalTextColor)
        : (branding?.textColor ?? BRANDING_DEFAULTS.textColor);
      styles.writeReviewBtnBgColor = ws.writeReviewBtnBgColor ?? md.writeReviewBtnBgColor;
      styles.writeReviewBtnTextColor = ws.writeReviewBtnTextColor ?? md.writeReviewBtnTextColor;
    }
    return styles;
  },
};
