import { EMAIL_SETTINGS_INTENTS, SMTP_PROVIDERS } from "@/utils/constants/emails";
import {
  EMAIL_TEMPLATE_DELAY_DAYS,
  EMAIL_TEMPLATE_MODAL_DEFAULTS,
} from "@/utils/constants/emailTemplateModal";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useFetcher } from "react-router";

const SAVE_INTENTS = [
  EMAIL_SETTINGS_INTENTS.SAVE_SMTP,
  EMAIL_SETTINGS_INTENTS.SAVE_SCOPE,
  EMAIL_SETTINGS_INTENTS.SAVE_EMAIL_SETTINGS,
];

function detectProvider(host) {
  if (!host) return "custom";
  return SMTP_PROVIDERS.find((p) => p.host === host)?.value ?? "custom";
}

export function useEmailSettings({ safeSMTP, scope, brandingInit }) {
  const fetcher = useFetcher();
  const lastData = fetcher.data;
  const handledSaveResultRef = useRef(null);

  const [smtpHost, setSmtpHost] = useState(safeSMTP.smtpHost);
  const [smtpPort, setSmtpPort] = useState(safeSMTP.smtpPort);
  const [smtpEncryption, setSmtpEncryption] = useState(safeSMTP.smtpEncryption);
  const [smtpUser, setSmtpUser] = useState(safeSMTP.smtpUser);
  const [smtpPass, setSmtpPass] = useState("");
  const [smtpFromEmail, setSmtpFromEmail] = useState(safeSMTP.smtpFromEmail);
  const [smtpFromName, setSmtpFromName] = useState(safeSMTP.smtpFromName);
  const [testEmail, setTestEmail] = useState("");
  const [selectedProvider, setSelectedProvider] = useState(() => detectProvider(safeSMTP.smtpHost));

  const [requestScope, setRequestScope] = useState(scope.emailRequestScope);
  const [maxProducts, setMaxProducts] = useState(scope.emailMaxProductsPerOrder);
  const [skipReviewed, setSkipReviewed] = useState(scope.emailSkipReviewedProducts);

  const [smtpModalOpen, setSmtpModalOpen] = useState(false);
  const [scopeModalOpen, setScopeModalOpen] = useState(false);
  const [templateModalOpen, setTemplateModalOpen] = useState(false);

  const [savedSettings, setSavedSettings] = useState({
    smtpHost: safeSMTP.smtpHost,
    smtpPort: safeSMTP.smtpPort,
    smtpEncryption: safeSMTP.smtpEncryption,
    smtpUser: safeSMTP.smtpUser,
    smtpFromEmail: safeSMTP.smtpFromEmail,
    smtpFromName: safeSMTP.smtpFromName,
    requestScope: scope.emailRequestScope,
    maxProducts: scope.emailMaxProductsPerOrder,
    skipReviewed: scope.emailSkipReviewedProducts,
  });

  const isSubmitting = useCallback(
    (intent) => fetcher.state === "submitting" && fetcher.formData?.get("intent") === intent,
    [fetcher.formData, fetcher.state]
  );

  // Persist saved settings and auto-close modals on success
  useEffect(() => {
    if (!lastData?.success) return;
    if (!SAVE_INTENTS.includes(lastData.intent)) return;
    if (handledSaveResultRef.current === lastData) return;
    handledSaveResultRef.current = lastData;

    setSavedSettings({ smtpHost, smtpPort, smtpEncryption, smtpUser, smtpFromEmail, smtpFromName, requestScope, maxProducts, skipReviewed });
    setSmtpPass("");

    if (lastData.intent === EMAIL_SETTINGS_INTENTS.SAVE_SMTP || lastData.intent === EMAIL_SETTINGS_INTENTS.SAVE_EMAIL_SETTINGS) {
      if (lastData.verified !== false) setSmtpModalOpen(false);
    }
    if (lastData.intent === EMAIL_SETTINGS_INTENTS.SAVE_SCOPE) setScopeModalOpen(false);
  }, [lastData, maxProducts, requestScope, skipReviewed, smtpEncryption, smtpFromEmail, smtpFromName, smtpHost, smtpPort, smtpUser]);

  const smtpVerified = !!safeSMTP.smtpVerifiedAt;
  const smtpHasError = !!safeSMTP.smtpLastError;

  const smtpStatus = useMemo(() => ({
    configured: safeSMTP.smtpConfigured,
    badgeTone: smtpVerified ? "success" : smtpHasError ? "critical" : "attention",
    badgeLabel: smtpVerified ? "Verified" : smtpHasError ? "Error" : safeSMTP.smtpConfigured ? "Not verified" : "Not configured",
    lastError: safeSMTP.smtpLastError,
    savedOk: (lastData?.intent === EMAIL_SETTINGS_INTENTS.SAVE_SMTP || lastData?.intent === EMAIL_SETTINGS_INTENTS.VERIFY_SMTP) && lastData?.verified === true,
    savedFail: (lastData?.intent === EMAIL_SETTINGS_INTENTS.SAVE_SMTP || lastData?.intent === EMAIL_SETTINGS_INTENTS.VERIFY_SMTP) && lastData?.verified === false,
    verifyError: lastData?.verifyError,
  }), [safeSMTP, smtpVerified, smtpHasError, lastData]);

  const smtpState = useMemo(() => ({
    smtpHost, smtpPort, smtpEncryption, smtpUser, smtpPass, smtpFromEmail, smtpFromName, testEmail,
  }), [smtpHost, smtpPort, smtpEncryption, smtpUser, smtpPass, smtpFromEmail, smtpFromName, testEmail]);

  const smtpSetters = useMemo(() => ({
    setSmtpHost, setSmtpPort, setSmtpEncryption, setSmtpUser, setSmtpPass, setSmtpFromEmail, setSmtpFromName, setTestEmail,
  }), []);

  const scopeState = useMemo(() => ({ requestScope, maxProducts, skipReviewed }), [requestScope, maxProducts, skipReviewed]);

  const scopeSetters = useMemo(() => ({ setRequestScope, setMaxProducts, setSkipReviewed }), []);

  const submitForm = useCallback((entries) => {
    const formData = new FormData();
    for (const [key, value] of Object.entries(entries)) formData.append(key, value);
    fetcher.submit(formData, { method: "POST" });
  }, [fetcher]);

  const submitSMTP = useCallback(() => {
    submitForm({ intent: EMAIL_SETTINGS_INTENTS.SAVE_SMTP, smtpHost, smtpPort, smtpEncryption, smtpUser, smtpPass, smtpFromEmail, smtpFromName });
  }, [submitForm, smtpHost, smtpPort, smtpEncryption, smtpUser, smtpPass, smtpFromEmail, smtpFromName]);

  const submitVerify = useCallback(() => {
    submitForm({ intent: EMAIL_SETTINGS_INTENTS.VERIFY_SMTP });
  }, [submitForm]);

  const submitTestEmail = useCallback(() => {
    if (!testEmail) return;
    submitForm({ intent: EMAIL_SETTINGS_INTENTS.TEST_EMAIL, toEmail: testEmail });
  }, [submitForm, testEmail]);

  const submitScope = useCallback(() => {
    submitForm({ intent: EMAIL_SETTINGS_INTENTS.SAVE_SCOPE, emailRequestScope: requestScope, emailMaxProductsPerOrder: maxProducts, emailSkipReviewedProducts: String(skipReviewed) });
  }, [submitForm, requestScope, maxProducts, skipReviewed]);

  const handleProviderChange = useCallback((value) => {
    setSelectedProvider(value);
    const preset = SMTP_PROVIDERS.find((p) => p.value === value);
    if (preset?.host) {
      setSmtpHost(preset.host);
      setSmtpPort(preset.port);
      setSmtpEncryption(preset.encryption);
    }
  }, []);

  const discardSmtpFields = useCallback(() => {
    setSmtpHost(savedSettings.smtpHost);
    setSmtpPort(savedSettings.smtpPort);
    setSmtpEncryption(savedSettings.smtpEncryption);
    setSmtpUser(savedSettings.smtpUser);
    setSmtpPass("");
    setSmtpFromEmail(savedSettings.smtpFromEmail);
    setSmtpFromName(savedSettings.smtpFromName);
    setSelectedProvider(detectProvider(savedSettings.smtpHost));
  }, [savedSettings]);

  const discardScopeFields = useCallback(() => {
    setRequestScope(savedSettings.requestScope);
    setMaxProducts(savedSettings.maxProducts);
    setSkipReviewed(savedSettings.skipReviewed);
  }, [savedSettings]);

  const handleCloseSmtpModal = useCallback(() => {
    discardSmtpFields();
    setSmtpModalOpen(false);
  }, [discardSmtpFields]);

  const handleCloseScopeModal = useCallback(() => {
    discardScopeFields();
    setScopeModalOpen(false);
  }, [discardScopeFields]);

  const submitTemplate = useCallback((state) => {
    submitForm({
      intent: EMAIL_SETTINGS_INTENTS.SAVE_TEMPLATE,
      type: state.type,
      subject: state.subject || "",
      bodyHtml: state.bodyHtml || "",
      isActive: String(state.isActive ?? EMAIL_TEMPLATE_MODAL_DEFAULTS.isActive),
      delayDays: String(EMAIL_TEMPLATE_DELAY_DAYS),
      templateName: state.templateName || "",
      reviewType: state.reviewType || EMAIL_TEMPLATE_MODAL_DEFAULTS.reviewType,
      reviewTrigger: state.reviewTrigger || EMAIL_TEMPLATE_MODAL_DEFAULTS.reviewTrigger,
      showStarsHelpText: String(state.showStarsHelpText ?? EMAIL_TEMPLATE_MODAL_DEFAULTS.showStarsHelpText),
      isFavorite: String(state.isFavorite ?? EMAIL_TEMPLATE_MODAL_DEFAULTS.isFavorite),
      accentColor: state.accentColor || EMAIL_TEMPLATE_MODAL_DEFAULTS.accentColor,
      starColor: state.starColor || EMAIL_TEMPLATE_MODAL_DEFAULTS.starColor,
      ctaText: state.ctaText || EMAIL_TEMPLATE_MODAL_DEFAULTS.ctaText,
      starCount: String(state.starCount || EMAIL_TEMPLATE_MODAL_DEFAULTS.starCount),
      headlineText: state.headlineText || "",
      messageText: state.messageText || "",
      preheaderText: state.preheaderText || "",
      showProductImage: String(state.showProductImage ?? true),
      showProductVariant: String(state.showProductVariant ?? true),
      showOrderNumber: String(state.showOrderNumber ?? true),
      buttonRadius: String(state.buttonRadius ?? EMAIL_TEMPLATE_MODAL_DEFAULTS.buttonRadius),
      ctaButtonWidth: state.ctaButtonWidth || EMAIL_TEMPLATE_MODAL_DEFAULTS.ctaButtonWidth,
      emailLogoUrl: state.logoUrl ?? brandingInit.emailLogoUrl,
      emailPrimaryColor: state.primaryColor ?? brandingInit.emailPrimaryColor,
      emailCtaText: brandingInit.emailCtaText,
    });
  }, [brandingInit.emailCtaText, brandingInit.emailLogoUrl, brandingInit.emailPrimaryColor, submitForm]);

  const submitTemplateSample = useCallback((state) => {
    submitForm({
      intent: EMAIL_SETTINGS_INTENTS.SEND_TEMPLATE_SAMPLE,
      type: state.type,
      subject: state.subject || "",
      bodyHtml: state.bodyHtml || "",
      accentColor: state.accentColor || EMAIL_TEMPLATE_MODAL_DEFAULTS.accentColor,
      starColor: state.starColor || EMAIL_TEMPLATE_MODAL_DEFAULTS.starColor,
      ctaText: state.ctaText || EMAIL_TEMPLATE_MODAL_DEFAULTS.ctaText,
      emailLogoUrl: state.logoUrl || "",
      emailPrimaryColor: state.primaryColor || state.accentColor || "#000000",
    });
  }, [submitForm]);

  return {
    smtpState,
    smtpSetters,
    smtpStatus,
    scopeState,
    scopeSetters,
    selectedProvider,
    handleProviderChange,
    lastData,
    smtpModalOpen,
    setSmtpModalOpen,
    scopeModalOpen,
    setScopeModalOpen,
    templateModalOpen,
    setTemplateModalOpen,
    handleCloseSmtpModal,
    handleCloseScopeModal,
    isSubmitting,
    submitSMTP,
    submitVerify,
    submitTestEmail,
    submitScope,
    submitTemplate,
    submitTemplateSample,
  };
}
