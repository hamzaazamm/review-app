import { IMMEDIATELY_VALUE, REQUEST_REVIEWS_INTENTS, TRIGGER_LABELS } from "@/utils/constants/emails";
import { useAppBridge } from "@shopify/app-bridge-react";
import { useCallback, useEffect, useState } from "react";
import { useFetcher } from "react-router";

export function useRequestReviews({
  autoSendEnabled,
  autoSendDelayDays,
  autoSendDelayUnit,
  autoSendTrigger,
}) {
  const shopify = useAppBridge();
  const fetcher = useFetcher();
  const resendFetcher = useFetcher();
  const bulkResendFetcher = useFetcher();
  const [resendingId, setResendingId] = useState(null);

  const processNowLoading =
    fetcher.state === "submitting" &&
    fetcher.formData?.get("intent") === REQUEST_REVIEWS_INTENTS.PROCESS_NOW;

  const retryFailedLoading =
    fetcher.state === "submitting" &&
    fetcher.formData?.get("intent") === REQUEST_REVIEWS_INTENTS.RETRY_FAILED;

  const isResendSubmitting = resendFetcher.state !== "idle";
  const bulkResendLoading = bulkResendFetcher.state !== "idle";

  const triggerLabel = (TRIGGER_LABELS[autoSendTrigger] || autoSendTrigger).toLowerCase();
  const autoSendLabel = autoSendEnabled
    ? String(autoSendDelayDays) === IMMEDIATELY_VALUE
      ? `Auto send: immediately after ${triggerLabel}.`
      : `Auto send: ${autoSendDelayDays} ${autoSendDelayUnit.slice(0, -1)}${Number(autoSendDelayDays) === 1 ? "" : "s"} after ${triggerLabel}.`
    : "Auto send is disabled in Email Scheduling.";

  useEffect(() => {
    const data = fetcher.data;
    if (!data) return;
    if (data.intent === REQUEST_REVIEWS_INTENTS.PROCESS_NOW) {
      if (data.success) {
        const msg = data.processed > 0
          ? `${data.processed} email${data.processed === 1 ? "" : "s"} queued for sending.`
          : "No pending emails due right now.";
        shopify.toast.show(msg);
      } else if (data.error) {
        shopify.toast.show(data.error, { isError: true });
      }
    }
    if (data.intent === REQUEST_REVIEWS_INTENTS.RETRY_FAILED && data.success) {
      shopify.toast.show("Failed emails moved back to the queue.");
    }
  }, [fetcher.data, shopify]);

  useEffect(() => {
    const data = resendFetcher.data;
    if (!data) return;
    if (data.intent === REQUEST_REVIEWS_INTENTS.RESEND) {
      if (data.success) shopify.toast.show("Email re-queued for the next send cycle.");
      else if (data.error) shopify.toast.show(data.error, { isError: true });
    }
  }, [resendFetcher.data, shopify]);

  useEffect(() => {
    if (resendFetcher.state === "idle") setResendingId(null);
  }, [resendFetcher.state]);

  useEffect(() => {
    const data = bulkResendFetcher.data;
    if (!data) return;
    if (data.intent === REQUEST_REVIEWS_INTENTS.BULK_RESEND) {
      if (data.success) {
        const parts = [];
        if (data.queued > 0) parts.push(`${data.queued} email${data.queued === 1 ? "" : "s"} re-queued`);
        if (data.skipped > 0) parts.push(`${data.skipped} skipped`);
        shopify.toast.show(parts.join(", ") || "Nothing to resend.");
      } else if (data.error) {
        shopify.toast.show(data.error, { isError: true });
      }
    }
  }, [bulkResendFetcher.data, shopify]);

  const submitProcessNow = useCallback(() => {
    const fd = new FormData();
    fd.append("intent", REQUEST_REVIEWS_INTENTS.PROCESS_NOW);
    fetcher.submit(fd, { method: "POST" });
  }, [fetcher]);

  const submitRetryFailed = useCallback(() => {
    const fd = new FormData();
    fd.append("intent", REQUEST_REVIEWS_INTENTS.RETRY_FAILED);
    fetcher.submit(fd, { method: "POST" });
  }, [fetcher]);

  const handleResend = useCallback((id) => {
    setResendingId(id);
    const fd = new FormData();
    fd.append("intent", REQUEST_REVIEWS_INTENTS.RESEND);
    fd.append("requestId", id);
    resendFetcher.submit(fd, { method: "POST" });
  }, [resendFetcher]);

  const handleBulkResend = useCallback((ids) => {
    const fd = new FormData();
    fd.append("intent", REQUEST_REVIEWS_INTENTS.BULK_RESEND);
    ids.forEach((id) => fd.append("requestIds[]", id));
    bulkResendFetcher.submit(fd, { method: "POST" });
  }, [bulkResendFetcher]);

  return {
    processNowLoading,
    retryFailedLoading,
    autoSendLabel,
    submitProcessNow,
    submitRetryFailed,
    handleResend,
    resendingId,
    isResendSubmitting,
    handleBulkResend,
    bulkResendLoading,
    bulkResendData: bulkResendFetcher.data,
  };
}
