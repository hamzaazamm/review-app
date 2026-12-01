import { APP_PATHS } from "@/utils/constants/paths";
import { DETAIL_INTENT_TOAST, STORE_REVIEW_PRODUCT_ID } from "@/utils/constants/reviews";
import { GID_PREFIXES } from "@/utils/constants/metafields";
import { formatFullDate } from "@/utils/helpers/dashboard";
import { STATUS_MAP } from "@/utils/constants/dashboard";
import { useAppBridge } from "@shopify/app-bridge-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFetcher, useNavigate, useNavigation } from "react-router";

function cleanShopifyId(id) {
    return String(id || "").split("/").pop();
}

function isShopifyProductId(productId) {
    const cleanId = String(productId || "").replace(GID_PREFIXES.PRODUCT, "");
    return cleanId && cleanId !== STORE_REVIEW_PRODUCT_ID && /^\d+$/.test(cleanId);
}

export function useReviewDetail({ review, shopDomain, prevId, nextId }) {
    const fetcher = useFetcher();
    const navigate = useNavigate();
    const navigation = useNavigation();
    const shopify = useAppBridge();
    const intentRef = useRef(null);
    const submitDataRef = useRef({});

    const [reasonModal, setReasonModal] = useState({ open: false, intent: null });
    const [selectedReason, setSelectedReason] = useState("");
    const [reasonError, setReasonError] = useState("");
    const [publicReply, setPublicReply] = useState(review.publicReply || "");
    const [privateNote, setPrivateNote] = useState(review.privateNote || "");
    const [savedReply, setSavedReply] = useState(review.publicReply || "");
    const [savedNote, setSavedNote] = useState(review.privateNote || "");
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [prevLoading, setPrevLoading] = useState(false);
    const [nextLoading, setNextLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [moderationError, setModerationError] = useState(null);
    const [editForm, setEditForm] = useState({
        rating: review.rating || 5,
        title: review.title || "",
        comment: review.comment || "",
        name: review.name || "",
    });

    const isDirtyReply = publicReply !== savedReply;
    const isDirtyNote = privateNote !== savedNote;
    const isNavigating = prevLoading || nextLoading;
    const isDirtyEdit =
        isEditing &&
        (editForm.rating !== (review.rating || 5) ||
            editForm.title !== (review.title || "") ||
            editForm.comment !== (review.comment || "") ||
            editForm.name !== (review.name || ""));
    const isEditFormValid = editForm.name.trim() !== "" && editForm.comment.trim() !== "";

    const currentStatus = fetcher.data?.newStatus || review.status;
    const status = STATUS_MAP[currentStatus] || { tone: "default", label: currentStatus };
    const date = formatFullDate(review.createdAt);

    const productAdminUrl = isShopifyProductId(review.productId)
        ? `https://${shopDomain}/admin/products/${cleanShopifyId(review.productId)}`
        : null;
    const orderAdminUrl = review.orderId
        ? `https://${shopDomain}/admin/orders/${cleanShopifyId(review.orderId)}`
        : null;

    useEffect(() => {
        if (navigation.state === "idle") {
            setPrevLoading(false);
            setNextLoading(false);
        }
    }, [navigation.state]);

    const isSubmitting = useCallback(
        (intent) => fetcher.state === "submitting" && fetcher.formData?.get("intent") === intent,
        [fetcher.state, fetcher.formData],
    );

    const isModerationBusy = [
        "approve",
        "reject",
        "spam",
        "archive",
        "restore",
        "delete",
    ].some(isSubmitting);

    const clearModerationError = useCallback(() => setModerationError(null), []);

    const submitIntent = useCallback(
        (intent, extra = {}) => {
            setModerationError(null);
            intentRef.current = intent;
            submitDataRef.current = extra;
            const fd = new FormData();
            fd.append("intent", intent);
            for (const [k, v] of Object.entries(extra)) fd.append(k, v);
            fetcher.submit(fd, { method: "POST" });
        },
        [fetcher],
    );

    useEffect(() => {
        if (fetcher.state !== "idle" || !intentRef.current) return;
        const intent = intentRef.current;
        if (fetcher.data?.success) {
            const message = DETAIL_INTENT_TOAST[intent];
            if (message) shopify.toast.show(message);
            if (intent === "reject" || intent === "spam") {
                setReasonModal({ open: false, intent: null });
            }
            if (intent === "delete") setDeleteModalOpen(false);
            if (intent === "public_reply") setSavedReply(submitDataRef.current.publicReply ?? "");
            if (intent === "private_note") setSavedNote(submitDataRef.current.privateNote ?? "");
            if (intent === "edit") setIsEditing(false);
        } else if (fetcher.data?.error) {
            if (intent === "reject" || intent === "spam") {
                setReasonModal({ open: false, intent: null });
            }
            if (intent === "delete") setDeleteModalOpen(false);
            setModerationError({
                title: "Could not update review",
                errors: Array.isArray(fetcher.data.errors)
                    ? fetcher.data.errors
                    : [fetcher.data.error],
            });
        }
        intentRef.current = null;
    }, [fetcher.state, fetcher.data, shopify]);

    const handleBack = useCallback(
        () => navigate(APP_PATHS.reviews),
        [navigate],
    );

    const handleNavPrev = useCallback(() => {
        setPrevLoading(true);
        navigate(APP_PATHS.reviewDetail(prevId));
    }, [navigate, prevId]);

    const handleNavNext = useCallback(() => {
        setNextLoading(true);
        navigate(APP_PATHS.reviewDetail(nextId));
    }, [navigate, nextId]);

    const handleApprove = useCallback(() => submitIntent("approve"), [submitIntent]);
    const handleReject = useCallback(() => {
        setSelectedReason("");
        setReasonError("");
        setReasonModal({ open: true, intent: "reject" });
    }, []);

    const handleSpam = useCallback(() => {
        setSelectedReason("");
        setReasonError("");
        setReasonModal({ open: true, intent: "spam" });
    }, []);
    const handleArchive = useCallback(() => submitIntent("archive"), [submitIntent]);
    const handleRestore = useCallback(() => submitIntent("restore"), [submitIntent]);

    const handleOpenDeleteModal = useCallback(() => setDeleteModalOpen(true), []);
    const handleCloseDeleteModal = useCallback(() => setDeleteModalOpen(false), []);

    const handleDeleteConfirm = useCallback(() => {
        submitIntent("delete");
    }, [submitIntent]);

    const handleReasonChange = useCallback((v) => {
        setSelectedReason(v);
        setReasonError("");
    }, []);

    const handleReasonConfirm = useCallback(() => {
        if (!selectedReason) {
            setReasonError("Please select a reason.");
            return;
        }
        submitIntent(reasonModal.intent, { reason: selectedReason });
    }, [selectedReason, reasonModal.intent, submitIntent]);

    const handleCloseReasonModal = useCallback(
        () => setReasonModal({ open: false, intent: null }),
        [],
    );

    const handleSaveReply = useCallback(
        () => submitIntent("public_reply", { publicReply }),
        [submitIntent, publicReply],
    );

    const handleCancelReply = useCallback(
        () => setPublicReply(savedReply),
        [savedReply],
    );

    const handleSaveNote = useCallback(
        () => submitIntent("private_note", { privateNote }),
        [submitIntent, privateNote],
    );

    const handleCancelNote = useCallback(
        () => setPrivateNote(savedNote),
        [savedNote],
    );

    const handleCopyEmail = useCallback(() => {
        navigator.clipboard.writeText(review.email);
        shopify.toast.show("Email copied");
    }, [review.email, shopify]);

    const handleEditStart = useCallback(() => {
        setEditForm({
            rating: review.rating || 5,
            title: review.title || "",
            comment: review.comment || "",
            name: review.name || "",
        });
        setIsEditing(true);
    }, [review.rating, review.title, review.comment, review.name]);

    const handleEditCancel = useCallback(() => setIsEditing(false), []);

    const handleEditChange = useCallback(
        (field, value) => setEditForm((prev) => ({ ...prev, [field]: value })),
        [],
    );

    const handleEditSave = useCallback(
        () =>
            submitIntent("edit", {
                rating: String(editForm.rating),
                title: editForm.title,
                comment: editForm.comment,
                name: editForm.name,
            }),
        [submitIntent, editForm],
    );

    return {
        // reply / note state
        publicReply,
        setPublicReply,
        privateNote,
        setPrivateNote,
        isDirtyReply,
        isDirtyNote,
        // derived display values
        currentStatus,
        status,
        date,
        productAdminUrl,
        orderAdminUrl,
        // modal state
        reasonModal,
        selectedReason,
        reasonError,
        deleteModalOpen,
        // navigation
        prevLoading,
        nextLoading,
        isNavigating,
        // loading check
        isSubmitting,
        isModerationBusy,
        moderationError,
        clearModerationError,
        // handlers — navigation
        handleBack,
        handleNavPrev,
        handleNavNext,
        // handlers — moderation
        handleApprove,
        handleReject,
        handleSpam,
        handleArchive,
        handleRestore,
        // handlers — delete
        handleOpenDeleteModal,
        handleCloseDeleteModal,
        handleDeleteConfirm,
        // handlers — reason modal
        handleReasonChange,
        handleReasonConfirm,
        handleCloseReasonModal,
        // handlers — text fields
        handleSaveReply,
        handleCancelReply,
        handleSaveNote,
        handleCancelNote,
        // handlers — misc
        handleCopyEmail,
        // edit state
        isEditing,
        editForm,
        isDirtyEdit,
        isEditFormValid,
        // handlers — edit
        handleEditStart,
        handleEditCancel,
        handleEditChange,
        handleEditSave,
    };
}
