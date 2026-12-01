import { FormSaveBar } from "@/components/common";
import TemplateBrandingSection from "@/components/settings/email/templates/TemplateBrandingSection";
import TemplateCustomizeSection from "@/components/settings/email/templates/TemplateCustomizeSection";
import TemplateEmailMetaSection from "@/components/settings/email/templates/TemplateEmailMetaSection";
import TemplateFeedback from "@/components/settings/email/templates/TemplateFeedback";
import TemplateHeader from "@/components/settings/email/templates/TemplateHeader";
import TemplatePreviewPane from "@/components/settings/email/templates/TemplatePreviewPane";
import TemplateProductDetailsSection from "@/components/settings/email/templates/TemplateProductDetailsSection";
import TemplateSchedulingCallout from "@/components/settings/email/templates/TemplateSchedulingCallout";
import TemplateStatusSection from "@/components/settings/email/templates/TemplateStatusSection";
import UnsavedTemplateDialog from "@/components/settings/email/templates/UnsavedTemplateDialog";
import { useEmailTemplates } from "@/hooks/useEmailTemplates";
import { getFocusableElements } from "@/utils/helpers/focus";
import {
  BlockStack,
  Divider,
} from "@shopify/polaris";
import PropTypes from "prop-types";
import { useEffect, useRef } from "react";
import styles from "./EmailTemplatesModal.module.css";

EmailTemplatesModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  templates: PropTypes.arrayOf(PropTypes.object).isRequired,
  branding: PropTypes.shape({
    logoUrl: PropTypes.string,
    primaryColor: PropTypes.string,
    ctaText: PropTypes.string,
  }).isRequired,
  result: PropTypes.shape({
    intent: PropTypes.string,
    success: PropTypes.bool,
    error: PropTypes.string,
    type: PropTypes.string,
    toEmail: PropTypes.string,
  }),
  saving: PropTypes.bool,
  sendingSample: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onManageScheduling: PropTypes.func,
  onSave: PropTypes.func.isRequired,
  onSendSample: PropTypes.func.isRequired,
};

export default function EmailTemplatesModal({
  isOpen,
  templates,
  branding,
  result,
  saving,
  sendingSample,
  onClose,
  onManageScheduling,
  onSave,
  onSendSample,
}) {
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  const {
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
    preview,
    activeDirty,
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
    dirtyTabs,
  } = useEmailTemplates({ isOpen, templates, branding, result, onSave, onSendSample, onClose });

  const hasUnsavedChanges = dirtyTabs.length > 0;

  // Scroll lock + focus save/restore — only tied to isOpen so that
  // changes to requestClose (caused by dirtyTabs changing) never retrigger
  // the cleanup and accidentally steal focus back mid-session.
  useEffect(() => {
    if (!isOpen) return undefined;
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => getFocusableElements(dialogRef.current || document.body)[0]?.focus(), 0);
    return () => {
      document.body.style.overflow = "";
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  // Keyboard: Escape closes, Tab is trapped — depends on requestClose separately
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        requestClose();
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = getFocusableElements(dialogRef.current);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, requestClose]);

  if (!isOpen) return null;

  return (
    <>
      <FormSaveBar
        id="email-templates-save-bar"
        open={hasUnsavedChanges}
        saving={saving}
        onSave={handleSave}
        onDiscard={handleDiscard}
      />
      <div
        ref={dialogRef}
        className={styles.overlay}
        role="dialog"
        aria-modal="true"
        aria-label="Sample email templates"
      >
        <TemplateHeader
          activeType={activeType}
          templateMode={templateMode}
          visibleTabs={visibleTabs}
          previewMode={previewMode}
          savingSample={sendingSample}
          styles={styles}
          templateState={templateState}
          onBack={requestClose}
          onSelectType={setActiveType}
          onModeChange={handleModeChange}
          onPreviewModeChange={setPreviewMode}
          onSendSample={handleSendSample}
        />

        <div className={styles.body}>
          <aside className={styles.settings}>
            <BlockStack gap="300">
              <TemplateFeedback activeType={activeType} result={result} />
              <TemplateStatusSection
                activeDirty={activeDirty}
                settings={activeSettings}
                onUpdate={updateActive}
              />
              <Divider />
              <TemplateBrandingSection
                logoUrl={logoUrl}
                primaryColor={primaryColor}
                onLogoUrlChange={setLogoUrl}
                onPrimaryColorChange={setPrimaryColor}
              />
              <Divider />
              <TemplateEmailMetaSection settings={activeSettings} onUpdate={updateActive} />
              <Divider />
              <TemplateCustomizeSection settings={activeSettings} onUpdate={updateActive} />
              <Divider />
              <TemplateProductDetailsSection settings={activeSettings} onUpdate={updateActive} />
              <TemplateSchedulingCallout styles={styles} onManageScheduling={onManageScheduling} />
            </BlockStack>
          </aside>

          <TemplatePreviewPane
            isActive={activeSettings.isActive}
            preview={preview}
            previewMode={previewMode}
            styles={styles}
          />
        </div>

        <UnsavedTemplateDialog
          open={leaveConfirmOpen}
          styles={styles}
          onCancel={cancelLeave}
          onConfirm={confirmLeave}
        />
      </div>
    </>
  );
}
