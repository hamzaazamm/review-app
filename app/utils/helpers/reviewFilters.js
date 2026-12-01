import {
    REVIEW_BOOLEAN_FILTER_OPTIONS,
    REVIEW_RATING_FILTER_OPTIONS,
    REVIEW_SOURCE_FILTER_OPTIONS,
    REVIEW_STATUS_FILTER_OPTIONS,
    REVIEW_TYPE_FILTER_OPTIONS,
} from "@/utils/constants/reviews";
import { presetToDateRange } from "@/utils/helpers/date";
import { ChoiceList, TextField } from "@shopify/polaris";
import { createElement } from "react";

export function getReviewFiltersFromUrl(url) {
    const status = url.searchParams.get("status") || "all";
    const query = url.searchParams.get("query") || "";
    const sort = url.searchParams.get("sort") || "date desc";
    const rating = url.searchParams.get("rating") || "";
    const verified = url.searchParams.get("verified") || "";
    const media = url.searchParams.get("media") || "";
    const reply = url.searchParams.get("reply") || "";
    const source = url.searchParams.get("source") || "";
    const dateFrom = url.searchParams.get("dateFrom") || "";
    const dateTo = url.searchParams.get("dateTo") || "";
    const datePreset = url.searchParams.get("datePreset") || "";
    const statusFilter = url.searchParams.get("statusFilter") || "";
    const type = url.searchParams.get("type") || "";
    const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10));
    const [sortKey = "date", sortDir = "desc"] = sort.split(" ");

    const resolvedDates = datePreset && datePreset !== "custom"
        ? presetToDateRange(datePreset)
        : { dateFrom, dateTo };

    return {
        status, query, sortKey, sortDir, page, rating, verified, media, reply, source,
        dateFrom: resolvedDates.dateFrom, dateTo: resolvedDates.dateTo,
        datePreset, statusFilter, type,
    };
}

const FILTER_LABEL_MAPS = {
    statusFilter: REVIEW_STATUS_FILTER_OPTIONS,
    rating: REVIEW_RATING_FILTER_OPTIONS,
    type: REVIEW_TYPE_FILTER_OPTIONS,
    verified: REVIEW_BOOLEAN_FILTER_OPTIONS,
    media: REVIEW_BOOLEAN_FILTER_OPTIONS,
    reply: REVIEW_BOOLEAN_FILTER_OPTIONS,
    source: REVIEW_SOURCE_FILTER_OPTIONS,
};

export function disambiguateFilterLabel(key, value) {
    return FILTER_LABEL_MAPS[key]?.find((o) => o.value === value)?.label || value;
}

export function buildChoiceFilter(title, choices, selectedValue, onChange) {
    return createElement(ChoiceList, {
        title,
        titleHidden: true,
        choices,
        selected: selectedValue ? [selectedValue] : [],
        onChange: (value) => onChange(value[0] || ""),
    });
}

export function buildDateField(label, value, onChange) {
    return createElement(TextField, {
        label,
        type: "date",
        value,
        onChange,
        autoComplete: "off",
    });
}

export function buildDatePill(preset, from, to, activeLabel) {
    if (!preset || preset === "all") return null;
    if (preset === "custom") {
        if (from && to) return `Date: ${from} – ${to}`;
        if (from) return `Date: from ${from}`;
        if (to) return `Date: to ${to}`;
        return "Date: Custom";
    }
    return `Date: ${activeLabel}`;
}
