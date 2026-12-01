import { ANALYTICS_DATE_LABELS } from "@/utils/constants/analytics";

export function formatAnalyticsValue(value, suffix) {
    if (typeof value === "number") return `${value.toLocaleString()}${suffix ?? ""}`;
    return `${value ?? 0}${suffix ?? ""}`;
}
import { APP_PATHS } from "@/utils/constants/paths";
import { presetToDateRange } from "@/utils/helpers/date";

export function getAnalyticsFiltersFromUrl(url) {
  const datePreset = url.searchParams.get("datePreset") || "all";
  const resolvedDates = datePreset === "all"
    ? { dateFrom: null, dateTo: null }
    : presetToDateRange(datePreset);

  return {
    datePreset,
    dateLabel: ANALYTICS_DATE_LABELS[datePreset] ?? ANALYTICS_DATE_LABELS.all,
    dateFrom: resolvedDates.dateFrom,
    dateTo: resolvedDates.dateTo,
    isAllTime: datePreset === "all",
  };
}

export function buildAnalyticsPeriodParams(datePreset) {
  return datePreset && datePreset !== "all" ? { datePreset } : {};
}

export function buildAnalyticsReviewsPath(params = {}, periodParams = {}) {
  const search = new URLSearchParams({ ...periodParams, ...params });
  const query = search.toString();
  return query ? `${APP_PATHS.reviews}?${query}` : APP_PATHS.reviews;
}

export function buildAnalyticsPathForDatePreset(datePreset) {
  const search = new URLSearchParams();
  if (datePreset && datePreset !== "all") search.set("datePreset", datePreset);
  return search.toString() ? `${APP_PATHS.analytics}?${search.toString()}` : APP_PATHS.analytics;
}
