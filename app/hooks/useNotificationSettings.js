import { NOTIFICATION_INTENTS, NOTIF_DEFAULTS } from "@/utils/constants/notifications";
import { useAppBridge } from "@shopify/app-bridge-react";
import { useCallback, useEffect, useState } from "react";
import { useFetcher } from "react-router";

export function useNotificationSettings(settings, shopEmail) {
  const shopify = useAppBridge();
  const fetcher = useFetcher();

  const [form, setForm] = useState({ ...settings });

  const isSaving = fetcher.state === "submitting";

  const isDirty =
    form.email1 !== settings.email1 ||
    form.email2 !== settings.email2 ||
    form.email3 !== settings.email3 ||
    form.notifNewReview !== settings.notifNewReview ||
    form.notifCopyToCustomerEmail !== settings.notifCopyToCustomerEmail ||
    form.notifNegativeThreshold !== settings.notifNegativeThreshold ||
    form.notifNegativeAltEnabled !== settings.notifNegativeAltEnabled ||
    form.negativeEmail1 !== settings.negativeEmail1 ||
    form.negativeEmail2 !== settings.negativeEmail2 ||
    form.negativeEmail3 !== settings.negativeEmail3;

  useEffect(() => {
    if (fetcher.data?.success) {
      shopify.toast.show("Notification settings saved.");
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
    fd.append("intent", NOTIFICATION_INTENTS.SAVE);
    fd.append("email1", form.email1);
    fd.append("email2", form.email2);
    fd.append("email3", form.email3);
    fd.append("notifNewReview", String(form.notifNewReview));
    fd.append("notifCopyToCustomerEmail", String(form.notifCopyToCustomerEmail));
    fd.append("notifNegativeThreshold", form.notifNegativeThreshold);
    fd.append("notifNegativeAltEnabled", String(form.notifNegativeAltEnabled));
    fd.append("negativeEmail1", form.negativeEmail1);
    fd.append("negativeEmail2", form.negativeEmail2);
    fd.append("negativeEmail3", form.negativeEmail3);
    fetcher.submit(fd, { method: "POST" });
  }, [fetcher, form]);

  const handleResetCard1 = useCallback(() => {
    setForm((prev) => ({
      ...prev,
      email1: shopEmail || "",
      email2: NOTIF_DEFAULTS.email2,
      email3: NOTIF_DEFAULTS.email3,
      notifNewReview: NOTIF_DEFAULTS.notifNewReview,
      notifCopyToCustomerEmail: NOTIF_DEFAULTS.notifCopyToCustomerEmail,
    }));
  }, [shopEmail]);

  const handleResetCard2 = useCallback(() => {
    setForm((prev) => ({
      ...prev,
      notifNegativeThreshold: NOTIF_DEFAULTS.notifNegativeThreshold,
      notifNegativeAltEnabled: NOTIF_DEFAULTS.notifNegativeAltEnabled,
      negativeEmail1: NOTIF_DEFAULTS.negativeEmail1,
      negativeEmail2: NOTIF_DEFAULTS.negativeEmail2,
      negativeEmail3: NOTIF_DEFAULTS.negativeEmail3,
    }));
  }, []);

  return {
    form,
    handleChange,
    handleSave,
    handleDiscard,
    handleResetCard1,
    handleResetCard2,
    isSaving,
    isDirty,
  };
}
