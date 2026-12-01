import {
  FLOATING_TAB_MODAL_FIELDS,
  STYLE_FIELDS,
  WIDGET_BEHAVIOR_DEFAULTS,
  WIDGET_BEHAVIOR_FIELDS,
  WIDGET_STYLE_FIELDS,
} from "@/utils/constants/branding";
import { WIDGETS } from "@/utils/constants/widgets";
import { gidToId } from "@/utils/helpers/index";

export const EMBED_HANDLE = WIDGETS.find((w) => w.type === "embed")?.handle;

export function resolveSelectedTheme(allThemes, themeId) {
  return (
    (themeId && allThemes.find((t) => t.id === themeId)) ??
    allThemes.find((t) => t.role === "MAIN") ??
    allThemes[0]
  );
}

export function buildThemeEditorBase(shopDomain, selectedTheme) {
  const numericId = gidToId(selectedTheme?.id ?? "");
  return numericId
    ? `https://${shopDomain}/admin/themes/${numericId}/editor`
    : `https://${shopDomain}/admin/themes/current/editor`;
}

export function buildEmbedDeepLink(themeEditorBase, apiKey, embedHandle) {
  return `${themeEditorBase}?context=apps&activateAppId=${apiKey}/${embedHandle}`;
}

export function buildBlockInstallUrl(themeEditorBase, apiKey, handle) {
  const target = handle === "reviews-widget" ? "newAppsSection" : "mainSection";
  return `${themeEditorBase}?template=product&addAppBlockId=${apiKey}/${handle}&target=${target}`;
}

export function mapWidgets(embedStatus, installedBlocks, themeEditorBase, apiKey, embedHandle) {
  return WIDGETS.map((w) => ({
    ...w,
    isLive: w.type === "embed" ? embedStatus.enabled : installedBlocks.includes(w.handle),
    installUrl:
      w.type === "embed"
        ? buildEmbedDeepLink(themeEditorBase, apiKey, embedHandle)
        : buildBlockInstallUrl(themeEditorBase, apiKey, w.handle),
  }));
}

export function buildThemeLabel(theme) {
  if (!theme) return "Select theme";
  return `${theme.name}${theme.role === "MAIN" ? " (Live)" : ""}`;
}

export function parseWidgetSavePayload(formData, handle) {
  const styles = {};
  const behavior = {};

  for (const field of (WIDGET_STYLE_FIELDS[handle] ?? STYLE_FIELDS)) {
    const isOverride = formData.get(`${field}_override`) === "true";
    if (!isOverride) {
      styles[field] = null;
    } else if (field === "borderRadius") {
      styles[field] = parseInt(formData.get(field), 10);
    } else {
      styles[field] = formData.get(field);
    }
  }

  if (handle === "floating-review-tab") {
    for (const field of FLOATING_TAB_MODAL_FIELDS) {
      styles[field] = formData.get(field) || null;
    }
  }

  for (const fieldDef of (WIDGET_BEHAVIOR_FIELDS[handle] ?? [])) {
    const val = formData.get(fieldDef.key);
    if (val === null) continue;
    if (fieldDef.type === "boolean") {
      behavior[fieldDef.key] = val === "true";
    } else if (fieldDef.type === "range") {
      behavior[fieldDef.key] = parseInt(val, 10);
    } else if (fieldDef.type === "select") {
      const def = WIDGET_BEHAVIOR_DEFAULTS[handle]?.[fieldDef.key];
      behavior[fieldDef.key] = typeof def === "number" ? parseInt(val, 10) : val;
    } else {
      behavior[fieldDef.key] = val;
    }
  }

  return { styles, behavior };
}

export function getWidgetButtonLabel(isLive, themeName) {
  if (isLive) return themeName ? `Added to theme` : "Added to theme";
  return themeName ? `Add to theme` : "Add to theme";
}

export function buildThemeActionGroups(themes, selectedTheme, onSelect) {
  return [
    {
      title: buildThemeLabel(selectedTheme),
      actions: themes.map((t) => ({
        content: t.name,
        badge: t.role === "MAIN" ? { content: "Live", tone: "success" } : undefined,
        active: t.id === selectedTheme?.id,
        onAction: () => onSelect(t.id),
      })),
    },
  ];
}
