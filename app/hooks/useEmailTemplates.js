import {
  EMAIL_TEMPLATE_MODAL_TABS,
  EMAIL_TEMPLATE_PREVIEW_MODES,
  REMINDER_MODE_TABS,
  TEMPLATE_MODES,
} from "@/utils/constants/emailTemplateModal";
import { buildEmailPreview } from "@/utils/helpers/emailPreview";
import {
    buildModalTemplatePayload,
    getModalTemplateSignature,
} from "@/utils/helpers/emailTemplateModal";
import {
  buildEmailTemplateSignatures,
  buildEmailTemplateStateMap,
} from "@/utils/helpers/emailTemplateState";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export function useEmailTemplates({ isOpen, templates, branding, result, onSave, onSendSample, onClose }) {
  const savedResultRef = useRef(null);

  const [templateMode, setTemplateMode] = useState(TEMPLATE_MODES.VARIANTS);
  const [activeType, setActiveType] = useState(EMAIL_TEMPLATE_MODAL_TABS[0].type);
  const [templateState, setTemplateState] = useState(() => buildEmailTemplateStateMap(templates));
  const [savedSignatures, setSavedSignatures] = useState(() => {
    const init = buildEmailTemplateStateMap(templates);
    return buildEmailTemplateSignatures(init);
  });
  const [previewMode, setPreviewMode] = useState(EMAIL_TEMPLATE_PREVIEW_MODES.DESKTOP);
  const [leaveConfirmOpen, setLeaveConfirmOpen] = useState(false);

  const visibleTabs = templateMode === TEMPLATE_MODES.REMINDERS
    ? REMINDER_MODE_TABS
    : EMAIL_TEMPLATE_MODAL_TABS;

  // Editable branding
  const [logoUrl, setLogoUrl] = useState(branding.logoUrl || "");
  const [primaryColor, setPrimaryColor] = useState(branding.primaryColor || "#000000");

  // Reset template state when modal opens — NOT tied to branding object reference
  useEffect(() => {
    if (!isOpen) return;
    const next = buildEmailTemplateStateMap(templates);
    setTemplateState(next);
    setSavedSignatures(buildEmailTemplateSignatures(next));
  }, [isOpen, templates]);

  // Sync branding primitive values when modal opens (separate from template state
  // so an inline branding object in JSX doesn't retrigger the template reset)
  const brandingLogoUrl = branding.logoUrl;
  const brandingPrimaryColor = branding.primaryColor;
  useEffect(() => {
    if (!isOpen) return;
    setLogoUrl(brandingLogoUrl || "");
    setPrimaryColor(brandingPrimaryColor || "#000000");
  }, [isOpen, brandingLogoUrl, brandingPrimaryColor]);

  // Mark tab selected after save
  useEffect(() => {
    if (!isOpen || result?.intent !== "save_template" || !result?.success || !result?.type) return;
    if (savedResultRef.current === result) return;
    savedResultRef.current = result;
    setTemplateState((prev) =>
      Object.fromEntries(
        Object.entries(prev).map(([type, s]) => [type, { ...s, isSelected: type === result.type }])
      )
    );
    setSavedSignatures((prev) => ({
      ...prev,
      [result.type]: getModalTemplateSignature(templateState[result.type]),
    }));
  }, [isOpen, result, templateState]);

  const dirtyTabs = useMemo(
    () => EMAIL_TEMPLATE_MODAL_TABS.filter(
      (tab) => getModalTemplateSignature(templateState[tab.type]) !== savedSignatures[tab.type]
    ),
    [savedSignatures, templateState]
  );

  const activeSettings = templateState[activeType] || {};
  const activePayload = buildModalTemplatePayload(activeSettings);

  const preview = buildEmailPreview(activePayload, {
    logoUrl,
    primaryColor: activeSettings.accentColor || primaryColor,
    accentColor: activeSettings.accentColor || primaryColor,
    starColor: activeSettings.starColor,
    ctaText: activeSettings.ctaText || branding.ctaText,
    preheaderText: activeSettings.preheaderText || "",
  });

  const activeDirty = dirtyTabs.some((tab) => tab.type === activeType);

  const updateActive = useCallback((patch) => {
    setTemplateState((prev) => ({
      ...prev,
      [activeType]: { ...prev[activeType], ...patch },
    }));
  }, [activeType]);

  const handleSave = useCallback(() => {
    onSave({ ...activePayload, logoUrl, primaryColor });
  }, [activePayload, logoUrl, primaryColor, onSave]);

  const handleSendSample = useCallback(() => {
    onSendSample({ ...activePayload, logoUrl, primaryColor });
  }, [activePayload, logoUrl, onSendSample, primaryColor]);

  const handleDiscard = useCallback(() => {
    const next = buildEmailTemplateStateMap(templates);
    setTemplateState(next);
    setSavedSignatures(buildEmailTemplateSignatures(next));
    setLogoUrl(branding.logoUrl || "");
    setPrimaryColor(branding.primaryColor || "#000000");
  }, [branding, templates]);

  const requestClose = useCallback(() => {
    if (dirtyTabs.length > 0) {
      setLeaveConfirmOpen(true);
      return;
    }
    onClose();
  }, [dirtyTabs.length, onClose]);

  const confirmLeave = useCallback(() => {
    setLeaveConfirmOpen(false);
    onClose();
  }, [onClose]);

  const cancelLeave = useCallback(() => setLeaveConfirmOpen(false), []);

  const handleModeChange = useCallback((mode) => {
    setTemplateMode(mode);
    // Reset to first tab of the new mode so activeType is always valid
    const firstTab = mode === TEMPLATE_MODES.REMINDERS
      ? REMINDER_MODE_TABS[0].type
      : EMAIL_TEMPLATE_MODAL_TABS[0].type;
    setActiveType(firstTab);
  }, []);

  return {
    templateMode,
    handleModeChange,
    visibleTabs,
    activeType,
    setActiveType,
    templateState,
    previewMode,
    setPreviewMode,
    leaveConfirmOpen,
    activeSettings,
    activePayload,
    preview,
    activeDirty,
    dirtyTabs,
    logoUrl,
    setLogoUrl,
    primaryColor,
    setPrimaryColor,
    updateActive,
    handleSave,
    handleDiscard,
    handleSendSample,
    requestClose,
    confirmLeave,
    cancelLeave,
  };
}
