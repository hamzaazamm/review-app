import { COUPON_INTENTS } from "@/utils/constants/coupon";
import { useAppBridge } from "@shopify/app-bridge-react";
import { useCallback, useEffect, useState } from "react";
import { useFetcher } from "react-router";

export function useCouponSettings(settings) {
  const shopify = useAppBridge();
  const fetcher = useFetcher();

  const [form, setForm] = useState({
    couponEnabled: settings?.couponEnabled ?? false,
    couponDiscount: settings?.couponDiscount ?? 10,
    couponPrefix: settings?.couponPrefix ?? "",
    couponMinOrder: settings?.couponMinOrder ?? 0,
  });

  const isSaving = fetcher.state === "submitting";

  const isDirty =
    form.couponEnabled !== (settings?.couponEnabled ?? false) ||
    form.couponDiscount !== (settings?.couponDiscount ?? 10) ||
    form.couponPrefix !== (settings?.couponPrefix ?? "") ||
    form.couponMinOrder !== (settings?.couponMinOrder ?? 0);

  useEffect(() => {
    if (fetcher.data?.success) {
      shopify.toast.show("Coupon settings saved.");
    }
  }, [fetcher.data, shopify]);

  const handleChange = useCallback((key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleSave = useCallback(() => {
    const fd = new FormData();
    fd.append("intent", COUPON_INTENTS.SAVE);
    fd.append("couponEnabled", String(form.couponEnabled));
    fd.append("couponDiscount", String(form.couponDiscount));
    fd.append("couponPrefix", form.couponPrefix);
    fd.append("couponMinOrder", String(form.couponMinOrder));
    fetcher.submit(fd, { method: "POST" });
  }, [fetcher, form]);

  const handleDiscard = useCallback(() => {
    setForm({
      couponEnabled: settings?.couponEnabled ?? false,
      couponDiscount: settings?.couponDiscount ?? 10,
      couponPrefix: settings?.couponPrefix ?? "",
      couponMinOrder: settings?.couponMinOrder ?? 0,
    });
  }, [settings]);

  return { form, handleChange, handleSave, handleDiscard, isSaving, isDirty };
}
