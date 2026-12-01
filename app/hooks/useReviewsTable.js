import {
    DATE_PRESET_OPTIONS,
    REVIEW_BOOLEAN_FILTER_OPTIONS,
    REVIEW_RATING_FILTER_OPTIONS,
    REVIEW_SOURCE_FILTER_OPTIONS,
    REVIEW_STATUS_FILTER_OPTIONS,
    REVIEW_TYPE_FILTER_OPTIONS,
    REVIEWS_FILTER_KEYS,
    REVIEWS_INTENT_TOAST,
    TAB_FILTER_MAP,
} from "@/utils/constants/reviews";
import { buildReviewsCsvFilename, downloadCsv } from "@/utils/helpers/csv";
import {
    buildChoiceFilter,
    buildDateField,
    buildDatePill,
    disambiguateFilterLabel,
} from "@/utils/helpers/reviewFilters";
import { useAppBridge } from "@shopify/app-bridge-react";
import { ChoiceList, IndexFiltersMode, useIndexResourceState, useSetIndexFiltersMode } from "@shopify/polaris";
import { AlertCircleIcon, ArchiveIcon, DeleteIcon, ExportIcon, ThumbsDownIcon, ThumbsUpIcon } from "@shopify/polaris-icons";
import { createElement, useCallback, useEffect, useRef, useState } from "react";
import { useFetcher, useLocation, useNavigate, useNavigation } from "react-router";

export function useReviewsTable({ tabCounts, reviews }) {
    const navigate = useNavigate();
    const navigation = useNavigation();
    const location = useLocation();
    const bulkFetcher = useFetcher();
    const rowFetcher = useFetcher();
    const bulkExportFetcher = useFetcher();
    const shopify = useAppBridge();

    const bulkFetcherMeta = useRef(null);
    const rowFetcherMeta = useRef(null);

    const params = new URLSearchParams(location.search);
    const currentStatus = params.get("status") || "all";
    const tabIndex = Object.values(TAB_FILTER_MAP).indexOf(currentStatus);

    const [selected, setSelected] = useState(tabIndex >= 0 ? tabIndex : 0);
    const [queryValue, setQueryValue] = useState(params.get("query") || "");
    const [sortSelected, setSortSelected] = useState([params.get("sort") || "date desc"]);
    const [statusFilter, setStatusFilter] = useState(params.get("statusFilter") || "");
    const [ratingFilter, setRatingFilter] = useState(params.get("rating") || "");
    const [typeFilter, setTypeFilter] = useState(params.get("type") || "");
    const [verifiedFilter, setVerifiedFilter] = useState(params.get("verified") || "");
    const [mediaFilter, setMediaFilter] = useState(params.get("media") || "");
    const [replyFilter, setReplyFilter] = useState(params.get("reply") || "");
    const [sourceFilter, setSourceFilter] = useState(params.get("source") || "");
    const [datePresetFilter, setDatePresetFilter] = useState(params.get("datePreset") || "");
    const [dateFromFilter, setDateFromFilter] = useState(params.get("dateFrom") || "");
    const [dateToFilter, setDateToFilter] = useState(params.get("dateTo") || "");

    const [clickedRowId, setClickedRowId] = useState(null);
    const [actionRowId, setActionRowId] = useState(null);
    const [deleteTargetId, setDeleteTargetId] = useState(null);
    const [bulkDeletePending, setBulkDeletePending] = useState(false);

    const { mode, setMode } = useSetIndexFiltersMode();

    const { selectedResources, allResourcesSelected, handleSelectionChange } =
        useIndexResourceState(reviews);

    const moveToPreviousPageIfEmpty = useCallback((deletedCount) => {
        const page = Number(new URLSearchParams(location.search).get("page") || "1");
        if (page <= 1 || reviews.length > deletedCount) return;

        const p = new URLSearchParams(location.search);
        const previousPage = page - 1;
        if (previousPage <= 1) {
            p.delete("page");
        } else {
            p.set("page", String(previousPage));
        }
        navigate(`?${p.toString()}`, { replace: true });
    }, [location.search, navigate, reviews.length]);

    useEffect(() => {
        if (navigation.state === "idle") setClickedRowId(null);
    }, [navigation.state]);

    useEffect(() => {
        if (rowFetcher.state !== "idle") return;
        setActionRowId(null);
        if (rowFetcher.data?.success && rowFetcherMeta.current) {
            const { intent, count = 1 } = rowFetcherMeta.current;
            const action = REVIEWS_INTENT_TOAST[intent] || "updated";
            shopify.toast.show(`Review ${action}`);
            if (intent === "bulk_delete") moveToPreviousPageIfEmpty(count);
            rowFetcherMeta.current = null;
        } else if (rowFetcher.data?.error) {
            shopify.toast.show(rowFetcher.data.error, { isError: true });
            rowFetcherMeta.current = null;
        }
    }, [rowFetcher.state, rowFetcher.data, shopify, moveToPreviousPageIfEmpty]);

    useEffect(() => {
        if (bulkFetcher.state !== "idle") return;
        if (bulkFetcher.data?.success && bulkFetcherMeta.current) {
            const { intent, count } = bulkFetcherMeta.current;
            const action = REVIEWS_INTENT_TOAST[intent] || "updated";
            const label = count === 1 ? "1 review" : `${count} reviews`;
            shopify.toast.show(`${label} ${action}`);
            if (intent === "bulk_delete") moveToPreviousPageIfEmpty(count);
            bulkFetcherMeta.current = null;
        } else if (bulkFetcher.data?.error) {
            shopify.toast.show(bulkFetcher.data.error, { isError: true });
            bulkFetcherMeta.current = null;
        }
    }, [bulkFetcher.state, bulkFetcher.data, shopify, moveToPreviousPageIfEmpty]);

    useEffect(() => {
        const csv = bulkExportFetcher.data?.intent === "bulk_export" ? bulkExportFetcher.data.csv : null;
        if (!csv) return;
        downloadCsv(csv, buildReviewsCsvFilename("selected"));
        const count = selectedResources.length;
        shopify.toast.show(`${count === 1 ? "1 review" : `${count} reviews`} exported`);
    }, [bulkExportFetcher.data, shopify, selectedResources.length]);

    const updateURL = useCallback(
        (key, value) => {
            const p = new URLSearchParams(location.search);
            if (value === "" || value === null) {
                p.delete(key);
            } else {
                p.set(key, value);
            }
            if (key !== "page") p.delete("page");
            navigate(`?${p.toString()}`);
        },
        [location.search, navigate],
    );

    const updateURLMulti = useCallback(
        (updates) => {
            const p = new URLSearchParams(location.search);
            for (const [key, value] of Object.entries(updates)) {
                if (value === "" || value === null) {
                    p.delete(key);
                } else {
                    p.set(key, value);
                }
            }
            p.delete("page");
            navigate(`?${p.toString()}`);
        },
        [location.search, navigate],
    );

    useEffect(() => {
        const timer = window.setTimeout(() => {
            if ((new URLSearchParams(location.search).get("query") || "") !== queryValue) {
                updateURL("query", queryValue);
            }
        }, 350);
        return () => window.clearTimeout(timer);
    }, [queryValue, location.search, updateURL]);

    const handleRowClick = useCallback((id, callback) => {
        setClickedRowId(id);
        callback?.(id);
    }, []);

    const handleQueryChange = useCallback((value) => setQueryValue(value), []);

    const handleCancelSearch = useCallback(() => {
        setQueryValue("");
        if ((new URLSearchParams(location.search).get("query") || "") !== "") {
            updateURL("query", "");
        }
        setMode(IndexFiltersMode.Default);
    }, [location.search, updateURL, setMode]);

    const handleTabChange = useCallback(
        (index) => {
            setSelected(index);
            updateURL("status", TAB_FILTER_MAP[index]);
        },
        [updateURL],
    );

    const handleSortChange = useCallback(
        (value) => {
            setSortSelected(value);
            updateURL("sort", value[0]);
        },
        [updateURL],
    );

    const updateFilter = useCallback((key, value, setter) => {
        setter(value);
        updateURL(key, value);
    }, [updateURL]);

    const handleClearAll = useCallback(() => {
        setStatusFilter("");
        setRatingFilter("");
        setTypeFilter("");
        setVerifiedFilter("");
        setMediaFilter("");
        setReplyFilter("");
        setSourceFilter("");
        setDatePresetFilter("");
        setDateFromFilter("");
        setDateToFilter("");
        const p = new URLSearchParams(location.search);
        REVIEWS_FILTER_KEYS.forEach((k) => p.delete(k));
        p.delete("page");
        navigate(`?${p.toString()}`);
    }, [location.search, navigate]);

    const activeDateLabel = DATE_PRESET_OPTIONS.find((o) => o.value === (datePresetFilter || "all"))?.label ?? "All time";

    const filters = [
        {
            key: "statusFilter",
            label: "Status",
            filter: buildChoiceFilter(
                "Status",
                REVIEW_STATUS_FILTER_OPTIONS,
                statusFilter,
                (value) => updateFilter("statusFilter", value === "all" ? "" : value, setStatusFilter),
            ),
            shortcut: true,
        },
        {
            key: "source",
            label: "Source",
            filter: buildChoiceFilter(
                "Source",
                REVIEW_SOURCE_FILTER_OPTIONS,
                sourceFilter,
                (value) => updateFilter("source", value, setSourceFilter),
            ),
            shortcut: true,
        },
        {
            key: "rating",
            label: "Rating",
            filter: buildChoiceFilter(
                "Rating",
                REVIEW_RATING_FILTER_OPTIONS,
                ratingFilter,
                (value) => updateFilter("rating", value, setRatingFilter),
            ),
            shortcut: true,
        },
        {
            key: "datePreset",
            label: activeDateLabel,
            filter: createElement(ChoiceList, {
                title: "Date range",
                titleHidden: true,
                choices: DATE_PRESET_OPTIONS,
                selected: [datePresetFilter || "all"],
                onChange: (value) => {
                    const preset = value[0] || "all";
                    setDatePresetFilter(preset);
                    if (preset !== "custom") {
                        setDateFromFilter("");
                        setDateToFilter("");
                        updateURLMulti({ datePreset: preset === "all" ? "" : preset, dateFrom: "", dateTo: "" });
                    } else {
                        updateURL("datePreset", "custom");
                    }
                },
            }),
            shortcut: true,
        },
        {
            key: "type",
            label: "Type",
            filter: buildChoiceFilter(
                "Type",
                REVIEW_TYPE_FILTER_OPTIONS,
                typeFilter,
                (value) => updateFilter("type", value, setTypeFilter),
            ),
        },
        {
            key: "verified",
            label: "Verified buyer",
            filter: buildChoiceFilter(
                "Verified buyer",
                REVIEW_BOOLEAN_FILTER_OPTIONS,
                verifiedFilter,
                (value) => updateFilter("verified", value, setVerifiedFilter),
            ),
        },
        {
            key: "media",
            label: "Has photos",
            filter: buildChoiceFilter(
                "Has photos",
                REVIEW_BOOLEAN_FILTER_OPTIONS,
                mediaFilter,
                (value) => updateFilter("media", value, setMediaFilter),
            ),
        },
        {
            key: "reply",
            label: "Has public reply",
            filter: buildChoiceFilter(
                "Has public reply",
                REVIEW_BOOLEAN_FILTER_OPTIONS,
                replyFilter,
                (value) => updateFilter("reply", value, setReplyFilter),
            ),
        },
        ...(datePresetFilter === "custom" ? [
            {
                key: "dateFrom",
                label: "From date",
                filter: buildDateField("From date", dateFromFilter, (value) => updateFilter("dateFrom", value, setDateFromFilter)),
            },
            {
                key: "dateTo",
                label: "To date",
                filter: buildDateField("To date", dateToFilter, (value) => updateFilter("dateTo", value, setDateToFilter)),
            },
        ] : []),
    ];

    const datePill = buildDatePill(datePresetFilter, dateFromFilter, dateToFilter, activeDateLabel);

    const appliedFilters = [
        statusFilter && statusFilter !== "all" && {
            key: "statusFilter",
            label: `Status: ${disambiguateFilterLabel("statusFilter", statusFilter)}`,
            onRemove: () => updateFilter("statusFilter", "", setStatusFilter),
        },
        sourceFilter && {
            key: "source",
            label: `Source: ${disambiguateFilterLabel("source", sourceFilter)}`,
            onRemove: () => updateFilter("source", "", setSourceFilter),
        },
        ratingFilter && {
            key: "rating",
            label: `Rating: ${disambiguateFilterLabel("rating", ratingFilter)}`,
            onRemove: () => updateFilter("rating", "", setRatingFilter),
        },
        datePill && {
            key: "datePreset",
            label: datePill,
            onRemove: () => {
                setDatePresetFilter("");
                setDateFromFilter("");
                setDateToFilter("");
                updateURLMulti({ datePreset: "", dateFrom: "", dateTo: "" });
            },
        },
        typeFilter && {
            key: "type",
            label: `Type: ${disambiguateFilterLabel("type", typeFilter)}`,
            onRemove: () => updateFilter("type", "", setTypeFilter),
        },
        verifiedFilter && {
            key: "verified",
            label: `Verified: ${disambiguateFilterLabel("verified", verifiedFilter)}`,
            onRemove: () => updateFilter("verified", "", setVerifiedFilter),
        },
        mediaFilter && {
            key: "media",
            label: `Photos: ${disambiguateFilterLabel("media", mediaFilter)}`,
            onRemove: () => updateFilter("media", "", setMediaFilter),
        },
        replyFilter && {
            key: "reply",
            label: `Public reply: ${disambiguateFilterLabel("reply", replyFilter)}`,
            onRemove: () => updateFilter("reply", "", setReplyFilter),
        },
        datePresetFilter === "custom" && dateFromFilter && {
            key: "dateFrom",
            label: `From: ${dateFromFilter}`,
            onRemove: () => updateFilter("dateFrom", "", setDateFromFilter),
        },
        datePresetFilter === "custom" && dateToFilter && {
            key: "dateTo",
            label: `To: ${dateToFilter}`,
            onRemove: () => updateFilter("dateTo", "", setDateToFilter),
        },
    ].filter(Boolean);

    const handleBulkAction = useCallback(
        (intent) => {
            bulkFetcherMeta.current = { intent, count: selectedResources.length };
            const fd = new FormData();
            fd.append("intent", intent);
            fd.append("reviewIds", JSON.stringify(selectedResources));
            bulkFetcher.submit(fd, { method: "POST" });
        },
        [selectedResources, bulkFetcher],
    );

    const handleBulkExport = useCallback(() => {
        const fd = new FormData();
        fd.append("intent", "bulk_export");
        fd.append("reviewIds", JSON.stringify(selectedResources));
        bulkExportFetcher.submit(fd, { method: "POST" });
    }, [selectedResources, bulkExportFetcher]);

    const handleRowAction = useCallback(
        (reviewId, intent) => {
            rowFetcherMeta.current = { intent, count: 1 };
            setActionRowId(reviewId);
            const fd = new FormData();
            fd.append("intent", intent);
            fd.append("reviewIds", JSON.stringify([reviewId]));
            rowFetcher.submit(fd, { method: "POST" });
        },
        [rowFetcher],
    );

    const handleConfirmDelete = useCallback(() => {
        if (!deleteTargetId) return;
        handleRowAction(deleteTargetId, "bulk_delete");
        setDeleteTargetId(null);
    }, [deleteTargetId, handleRowAction]);

    const handleBulkDeleteConfirm = useCallback(() => {
        handleBulkAction("bulk_delete");
        setBulkDeletePending(false);
    }, [handleBulkAction]);

    const tabs = [
        { id: "all", content: `All (${tabCounts?.all ?? 0})` },
        { id: "pending", content: `Pending (${tabCounts?.pending ?? 0})` },
        { id: "published", content: `Published (${tabCounts?.published ?? 0})` },
        { id: "rejected", content: `Rejected (${tabCounts?.rejected ?? 0})` },
        { id: "spam", content: `Spam (${tabCounts?.spam ?? 0})` },
        { id: "archived", content: `Archived (${tabCounts?.archived ?? 0})` },
    ];

    const promotedBulkActions = [
        { content: "Publish reviews", icon: ThumbsUpIcon, onAction: () => handleBulkAction("bulk_approve") },
        { content: "Reject reviews", icon: ThumbsDownIcon, onAction: () => handleBulkAction("bulk_reject") },
    ];

    const bulkActions = [
        { content: "Spam reviews", icon: AlertCircleIcon, onAction: () => handleBulkAction("bulk_spam") },
        { content: "Archive reviews", icon: ArchiveIcon, onAction: () => handleBulkAction("bulk_archive") },
        { content: "Export reviews", icon: ExportIcon, onAction: handleBulkExport },
        { content: "Delete reviews", icon: DeleteIcon, destructive: true, onAction: () => setBulkDeletePending(true) },
    ];

    return {
        selected,
        queryValue,
        sortSelected,
        mode,
        setMode,
        tabs,
        filters,
        appliedFilters,
        promotedBulkActions,
        bulkActions,
        selectedResources,
        allResourcesSelected,
        handleSelectionChange,
        handleQueryChange,
        handleCancelSearch,
        handleClearAll,
        handleTabChange,
        handleSortChange,
        updateURL,
        isBulkSubmitting: bulkFetcher.state === "submitting",
        clickedRowId,
        handleRowClick,
        actionRowId,
        isRowActionLoading: rowFetcher.state === "submitting",
        handleRowAction,
        deleteTargetId,
        setDeleteTargetId,
        handleConfirmDelete,
        bulkDeletePending,
        setBulkDeletePending,
        handleBulkDeleteConfirm,
    };
}
