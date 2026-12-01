import { useAppBridge } from "@shopify/app-bridge-react";
import { useCallback, useEffect, useState } from "react";
import { useFetcher } from "react-router";

const INTENT = "save";

export function useModerationSettings(settings) {
  const shopify = useAppBridge();
  const fetcher = useFetcher();

  const [form, setForm] = useState({
    reviewsEnabled: settings.reviewsEnabled,
    moderationMode: settings.moderationMode,
    minRatingToPublish: settings.minRatingToPublish,
    blockedKeywords: settings.blockedKeywords,
    verifiedBuyersOnly: settings.verifiedBuyersOnly,
    allowDuplicateReviews: settings.allowDuplicateReviews,
    minReviewLength: settings.minReviewLength,
  });

  const isSaving = fetcher.state === "submitting";

  const isDirty =
    form.reviewsEnabled !== settings.reviewsEnabled ||
    form.moderationMode !== settings.moderationMode ||
    form.minRatingToPublish !== settings.minRatingToPublish ||
    form.blockedKeywords !== settings.blockedKeywords ||
    form.verifiedBuyersOnly !== settings.verifiedBuyersOnly ||
    form.allowDuplicateReviews !== settings.allowDuplicateReviews ||
    form.minReviewLength !== settings.minReviewLength;

  useEffect(() => {
    if (fetcher.data?.success) {
      shopify.toast.show("Moderation settings saved.");
    }
  }, [fetcher.data, shopify]);

  const handleChange = useCallback((key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleDiscard = useCallback(() => {
    setForm({ ...settings });
  }, [settings]);

  const handleSave = useCallback(() => {
    const fd = new FormData();
    fd.append("intent", INTENT);
    fd.append("reviewsEnabled", String(form.reviewsEnabled));
    fd.append("moderationMode", form.moderationMode);
    fd.append("minRatingToPublish", String(form.minRatingToPublish));
    fd.append("blockedKeywords", form.blockedKeywords);
    fd.append("verifiedBuyersOnly", String(form.verifiedBuyersOnly));
    fd.append("allowDuplicateReviews", String(form.allowDuplicateReviews));
    fd.append("minReviewLength", String(form.minReviewLength));
    fetcher.submit(fd, { method: "POST" });
  }, [fetcher, form]);

  return { form, handleChange, handleSave, handleDiscard, isSaving, isDirty };
}
