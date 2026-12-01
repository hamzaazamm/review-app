import { downloadCsv } from "@/utils/helpers/csv";
import { useCallback, useEffect, useState } from "react";
import { useFetcher } from "react-router";

export function useAdvancedSettings(settings, reviewCounts, requestCount) {
    const fetcher = useFetcher();
    const deleteFetcher = useFetcher();
    const requestFetcher = useFetcher();
    const brandingFetcher = useFetcher();
    const exportFetcher = useFetcher();

    const [form, setForm] = useState({
        reviewsEnabled: settings?.reviewsEnabled ?? true,
        allowDuplicateReviews: settings?.allowDuplicateReviews ?? true,
    });

    const saving = fetcher.state === "submitting";
    const isDirty =
        form.reviewsEnabled !== (settings?.reviewsEnabled ?? true) ||
        form.allowDuplicateReviews !== (settings?.allowDuplicateReviews ?? true);

    const liveReviewCount = deleteFetcher.data?.deleted === "reviews" ? 0 : reviewCounts.all;
    const liveRequestCount = requestFetcher.data?.deleted === "requests" ? 0 : requestCount;

    const handleChange = useCallback((key, value) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    }, []);

    const handleDiscard = useCallback(() => {
        setForm({
            reviewsEnabled: settings?.reviewsEnabled ?? true,
            allowDuplicateReviews: settings?.allowDuplicateReviews ?? true,
        });
    }, [settings]);

    const handleSave = useCallback(() => {
        const fd = new FormData();
        fd.append("intent", "save");
        fd.append("reviewsEnabled", String(form.reviewsEnabled));
        fd.append("allowDuplicateReviews", String(form.allowDuplicateReviews));
        fetcher.submit(fd, { method: "POST" });
    }, [form, fetcher]);

    const handleDeleteAllReviews = useCallback(() => {
        const fd = new FormData();
        fd.append("intent", "delete_all_reviews");
        deleteFetcher.submit(fd, { method: "POST" });
    }, [deleteFetcher]);

    const handleDeleteAllRequests = useCallback(() => {
        const fd = new FormData();
        fd.append("intent", "delete_all_requests");
        requestFetcher.submit(fd, { method: "POST" });
    }, [requestFetcher]);

    const handleResetBranding = useCallback(() => {
        const fd = new FormData();
        fd.append("intent", "reset_branding");
        brandingFetcher.submit(fd, { method: "POST" });
    }, [brandingFetcher]);

    const handleExport = useCallback(() => {
        const fd = new FormData();
        fd.append("intent", "export_all_reviews");
        exportFetcher.submit(fd, { method: "POST" });
    }, [exportFetcher]);

    useEffect(() => {
        if (exportFetcher.data?.csv) {
            downloadCsv(exportFetcher.data.csv, "all-reviews.csv");
        }
    }, [exportFetcher.data]);

    return {
        form,
        isDirty,
        saving,
        liveReviewCount,
        liveRequestCount,
        handleChange,
        handleDiscard,
        handleSave,
        handleDeleteAllReviews,
        deletingReviews: deleteFetcher.state === "submitting",
        deleteReviewsSuccess: deleteFetcher.data?.deleted === "reviews",
        handleDeleteAllRequests,
        deletingRequests: requestFetcher.state === "submitting",
        deleteRequestsSuccess: requestFetcher.data?.deleted === "requests",
        handleResetBranding,
        resettingBranding: brandingFetcher.state === "submitting",
        resetBrandingSuccess: brandingFetcher.data?.deleted === "branding",
        handleExport,
        exporting: exportFetcher.state === "submitting",
    };
}
