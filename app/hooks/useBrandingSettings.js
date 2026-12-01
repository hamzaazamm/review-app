import { BRANDING_DEFAULTS } from "@/utils/constants/branding";
import { useAppBridge } from "@shopify/app-bridge-react";
import { useCallback, useEffect, useState } from "react";
import { useFetcher } from "react-router";

const BRANDING_KEYS = ["starColor", "primaryColor", "textColor", "bgColor", "borderColor", "borderRadius"];

function buildForm(source) {
  return {
    starColor: source?.starColor ?? BRANDING_DEFAULTS.starColor,
    primaryColor: source?.primaryColor ?? BRANDING_DEFAULTS.primaryColor,
    textColor: source?.textColor ?? BRANDING_DEFAULTS.textColor,
    bgColor: source?.bgColor ?? BRANDING_DEFAULTS.bgColor,
    borderColor: source?.borderColor ?? BRANDING_DEFAULTS.borderColor,
    borderRadius: source?.borderRadius ?? BRANDING_DEFAULTS.borderRadius,
  };
}

export function useBrandingSettings(branding) {
  const shopify = useAppBridge();
  const fetcher = useFetcher();
  const [form, setForm] = useState(() => buildForm(branding));

  const isSaving = fetcher.state === "submitting";

  // Compare against live loader data so isDirty clears after save + revalidation
  const isDirty = BRANDING_KEYS.some(
    (k) => String(form[k]) !== String(branding?.[k] ?? BRANDING_DEFAULTS[k])
  );

  useEffect(() => {
    if (fetcher.data?.success) {
      shopify.toast.show("Branding saved.");
    }
  }, [fetcher.data, shopify]);

  const handleChange = useCallback((key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleSave = useCallback(() => {
    const fd = new FormData();
    fd.append("intent", "save");
    Object.entries(form).forEach(([k, v]) => fd.append(k, String(v)));
    fetcher.submit(fd, { method: "POST" });
  }, [fetcher, form]);

  const handleDiscard = useCallback(() => {
    setForm(buildForm(branding));
  }, [branding]);

  const handleResetToDefaults = useCallback(() => {
    setForm(buildForm(BRANDING_DEFAULTS));
  }, []);

  const handleSelectPreset = useCallback((preset) => {
    setForm(buildForm(preset));
  }, []);

  return {
    form,
    handleChange,
    handleSave,
    handleDiscard,
    handleResetToDefaults,
    handleSelectPreset,
    isSaving,
    isDirty,
  };
}
