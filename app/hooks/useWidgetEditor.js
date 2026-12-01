import {
  BRANDING_DEFAULTS,
  FLOATING_TAB_MODAL_DEFAULTS,
  FLOATING_TAB_MODAL_FIELDS,
  STYLE_FIELDS,
  WIDGET_BEHAVIOR_DEFAULTS,
  WIDGET_STYLE_FIELDS,
} from "@/utils/constants/branding";
import { APP_PATHS } from "@/utils/constants/paths";
import { useAppBridge } from "@shopify/app-bridge-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useFetcher, useNavigate } from "react-router";

const FLOATING_TAB_HANDLE = "floating-review-tab";
const REVIEWS_WIDGET_HANDLE = "reviews-widget";
const STAR_RATING_HANDLE = "star-rating";
const WRITE_REVIEW_HANDLE = "write-a-review";
const REVIEW_COUNTER_HANDLE = "review-counter";

const TAB_BEHAVIOR_KEYS = [
  "tabStyle",
  "tabText",
  "tabTextPosition",
  "tabTextSize",
  "tabTheme",
  "showOn",
  "positionVertical",
];

const POPUP_BEHAVIOR_KEYS = [
  "popupTheme",
  "widgetTitle",
  "writeReviewButtonText",
  "reviewsPerPage",
  "showDates",
  "showName",
  "showDescription",
  "showPublicReply",
  "showImages",
  "showSearch",
  "showFilters",
  "showSort",
  "showPagination",
  "nameFontSize",
  "dateFontSize",
  "titleFontSize",
  "commentFontSize",
  "popupStarSize",
  "showWriteReviewButton",
  "writeReviewBtnSize",
  "writeReviewBtnPosition",
  "overridePopupColors",
];

export function useWidgetEditor({ widget, branding, widgetSettings }) {
  const fetcher = useFetcher();
  const navigate = useNavigate();
  const shopify = useAppBridge();
  const isFloatingTab = widget.handle === FLOATING_TAB_HANDLE;
  const isReviewsWidget = widget.handle === REVIEWS_WIDGET_HANDLE;
  const isStarRating = widget.handle === STAR_RATING_HANDLE;
  const isWriteReview = widget.handle === WRITE_REVIEW_HANDLE;
  const isReviewCounter = widget.handle === REVIEW_COUNTER_HANDLE;

  const brandingValues = useMemo(
    () => ({
      starColor: branding?.starColor ?? BRANDING_DEFAULTS.starColor,
      emptyStarColor: BRANDING_DEFAULTS.emptyStarColor,
      buttonTextColor: BRANDING_DEFAULTS.buttonTextColor,
      primaryColor: branding?.primaryColor ?? BRANDING_DEFAULTS.primaryColor,
      textColor: branding?.textColor ?? BRANDING_DEFAULTS.textColor,
      bgColor: branding?.bgColor ?? BRANDING_DEFAULTS.bgColor,
      borderColor: branding?.borderColor ?? BRANDING_DEFAULTS.borderColor,
      inputBorderColor: BRANDING_DEFAULTS.inputBorderColor,
      borderRadius: branding?.borderRadius ?? BRANDING_DEFAULTS.borderRadius,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const behaviorDefaults = useMemo(
    () => WIDGET_BEHAVIOR_DEFAULTS[widget.handle] ?? {},
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const computeInitialStyleEnabled = useCallback(
    () => STYLE_FIELDS.reduce((acc, f) => ({ ...acc, [f]: (widgetSettings?.styles ?? {})[f] != null }), {}),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const computeInitialStyleValues = useCallback(
    () => STYLE_FIELDS.reduce((acc, f) => ({ ...acc, [f]: (widgetSettings?.styles ?? {})[f] ?? brandingValues[f] }), {}),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const computeInitialBehavior = useCallback(() => {
    const base = Object.keys(behaviorDefaults).reduce(
      (acc, k) => ({ ...acc, [k]: (widgetSettings?.behavior ?? {})[k] ?? behaviorDefaults[k] }),
      {},
    );
    if (isFloatingTab && !(widgetSettings?.behavior ?? {}).tabTheme) {
      const floatingTabFields = WIDGET_STYLE_FIELDS[FLOATING_TAB_HANDLE] ?? [];
      base.tabTheme = floatingTabFields.some((f) => (widgetSettings?.styles ?? {})[f] != null)
        ? "custom"
        : "default";
    }
    return base;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const computeInitialModalValues = useCallback(
    () => FLOATING_TAB_MODAL_FIELDS.reduce(
      (acc, f) => ({ ...acc, [f]: (widgetSettings?.styles ?? {})[f] ?? FLOATING_TAB_MODAL_DEFAULTS[f] }),
      {},
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const [initialStyleEnabled, setInitialStyleEnabled] = useState(computeInitialStyleEnabled);
  const [initialStyleValues, setInitialStyleValues] = useState(computeInitialStyleValues);
  const [initialBehavior, setInitialBehavior] = useState(computeInitialBehavior);
  const [initialModalValues, setInitialModalValues] = useState(computeInitialModalValues);

  const [styleEnabled, setStyleEnabled] = useState(initialStyleEnabled);
  const [styleValues, setStyleValues] = useState(initialStyleValues);
  const [behavior, setBehavior] = useState(initialBehavior);
  const [modalValues, setModalValues] = useState(initialModalValues);
  const [openSections, setOpenSections] = useState(
    isFloatingTab
      ? { tabSettings: false, popupSettings: true, advanced: false }
      : isReviewsWidget
        ? { general: true, display: false, styles: false }
        : isStarRating
          ? { general: true, styles: false, advanced: false }
          : isWriteReview
            ? { button: true, modal: false }
            : isReviewCounter
              ? { general: true, styles: false, advanced: false }
              : { settings: true, appearance: true },
  );

  const isDirty = useMemo(() => {
    const enabledDirty = STYLE_FIELDS.some((f) => styleEnabled[f] !== initialStyleEnabled[f]);
    const valuesDirty = STYLE_FIELDS.some(
      (f) => String(styleValues[f]) !== String(initialStyleValues[f]),
    );
    const behaviorDirty = Object.keys(initialBehavior).some(
      (k) => String(behavior[k]) !== String(initialBehavior[k]),
    );
    const modalDirty =
      isFloatingTab &&
      FLOATING_TAB_MODAL_FIELDS.some(
        (f) => String(modalValues[f]) !== String(initialModalValues[f]),
      );
    return enabledDirty || valuesDirty || behaviorDirty || modalDirty;
  }, [
    styleEnabled,
    styleValues,
    behavior,
    modalValues,
    initialStyleEnabled,
    initialStyleValues,
    initialBehavior,
    initialModalValues,
    isFloatingTab,
  ]);

  const effectiveStyles = useMemo(() => {
    const base = STYLE_FIELDS.reduce((acc, f) => {
      // Floating tab "custom" theme treats all style fields as overridden
      const enabled =
        isFloatingTab && behavior.tabTheme === "custom" ? true : styleEnabled[f];
      return { ...acc, [f]: enabled ? styleValues[f] : brandingValues[f] };
    }, {});
    if (isFloatingTab) {
      const overrideColors = behavior.overridePopupColors ?? false;
      const brandingFallbacks = overrideColors
        ? {}
        : {
            modalBgColor: brandingValues.bgColor,
            modalAccentColor: brandingValues.primaryColor,
            modalTextColor: brandingValues.textColor,
          };
      FLOATING_TAB_MODAL_FIELDS.forEach((f) => {
        base[f] = brandingFallbacks[f] ?? modalValues[f];
      });
    }
    return base;
  }, [styleEnabled, styleValues, brandingValues, isFloatingTab, behavior.tabTheme, behavior.overridePopupColors, modalValues]);

  const handleStyleToggle = useCallback(
    (field, enabled) => setStyleEnabled((p) => ({ ...p, [field]: enabled })),
    [],
  );
  const handleStyleChange = useCallback(
    (field, value) => setStyleValues((p) => ({ ...p, [field]: value })),
    [],
  );
  const handleBehaviorChange = useCallback(
    (key, value) => setBehavior((p) => ({ ...p, [key]: value })),
    [],
  );
  const handleModalChange = useCallback(
    (field, value) => setModalValues((p) => ({ ...p, [field]: value })),
    [],
  );

  const handleReset = useCallback(() => {
    setStyleEnabled(STYLE_FIELDS.reduce((acc, f) => ({ ...acc, [f]: false }), {}));
    setStyleValues({ ...brandingValues });
  }, [brandingValues]);

  const handleModalReset = useCallback(
    () => setModalValues({ ...FLOATING_TAB_MODAL_DEFAULTS }),
    [],
  );

  const handleResetTab = useCallback(() => {
    const defaults = WIDGET_BEHAVIOR_DEFAULTS[widget.handle] ?? {};
    setBehavior((prev) => {
      const updated = { ...prev };
      TAB_BEHAVIOR_KEYS.forEach((k) => {
        if (k in defaults) updated[k] = defaults[k];
      });
      return updated;
    });
    setStyleEnabled(STYLE_FIELDS.reduce((acc, f) => ({ ...acc, [f]: false }), {}));
    setStyleValues({ ...brandingValues });
  }, [brandingValues, widget.handle]);

  const handleResetPopup = useCallback(() => {
    const defaults = WIDGET_BEHAVIOR_DEFAULTS[widget.handle] ?? {};
    setBehavior((prev) => {
      const updated = { ...prev };
      POPUP_BEHAVIOR_KEYS.forEach((k) => {
        if (k in defaults) updated[k] = defaults[k];
      });
      return updated;
    });
    setModalValues({ ...FLOATING_TAB_MODAL_DEFAULTS });
  }, [widget.handle]);

  const handleResetAll = useCallback(() => {
    handleResetTab();
    handleResetPopup();
    setBehavior({ ...behaviorDefaults });
  }, [handleResetTab, handleResetPopup, behaviorDefaults]);

  const toggleSection = useCallback(
    (key) => {
      setOpenSections((p) => {
        if (isReviewsWidget || isStarRating || isWriteReview || isReviewCounter) {
          const sectionKeys = Array.from(new Set([...Object.keys(p), key]));
          return sectionKeys.reduce(
            (acc, sectionKey) => ({ ...acc, [sectionKey]: sectionKey === key ? !p[key] : false }),
            {},
          );
        }
        const next = { ...p, [key]: !p[key] };
        if (isFloatingTab) {
          if (key === "tabSettings" && !p[key]) next.popupSettings = false;
          if (key === "popupSettings" && !p[key]) next.tabSettings = false;
          if (key === "advanced" && !p[key]) {
            next.tabSettings = false;
            next.popupSettings = false;
          }
        }
        return next;
      });
    },
    [isFloatingTab, isReviewsWidget, isStarRating, isWriteReview, isReviewCounter],
  );

  // After a successful save, advance the "initial" snapshot to match current state
  // so isDirty resets to false and the save bar closes.
  useEffect(() => {
    if (fetcher.state !== "idle") return;
    if (fetcher.data?.success) {
      setInitialStyleEnabled({ ...styleEnabled });
      setInitialStyleValues({ ...styleValues });
      setInitialBehavior({ ...behavior });
      if (isFloatingTab) setInitialModalValues({ ...modalValues });
      shopify.toast.show("Widget settings saved.");
    } else if (fetcher.data?.error) {
      shopify.toast.show(fetcher.data.error, { isError: true });
    }
  }, [fetcher.state, fetcher.data, shopify]);

  const handleSave = useCallback(() => {
    const fd = new FormData();
    fd.append("intent", "save");

    // Floating tab custom theme has no per-field toggles, so persist its color fields as overrides.
    const isDefaultTheme = isFloatingTab && behavior.tabTheme === "default";
    const floatingTabStyleFields = WIDGET_STYLE_FIELDS[FLOATING_TAB_HANDLE] ?? [];
    for (const field of STYLE_FIELDS) {
      const shouldOverride = isDefaultTheme
        ? false
        : isFloatingTab
          ? floatingTabStyleFields.includes(field)
          : styleEnabled[field];
      fd.append(`${field}_override`, String(shouldOverride));
      const value = isDefaultTheme ? brandingValues[field] : styleValues[field];
      fd.append(field, String(value));
    }

    Object.entries(behavior).forEach(([k, v]) => fd.append(k, String(v)));

    if (isFloatingTab) {
      FLOATING_TAB_MODAL_FIELDS.forEach((f) => fd.append(f, String(modalValues[f])));
    }

    fetcher.submit(fd, { method: "POST" });
  }, [fetcher, styleEnabled, styleValues, behavior, isFloatingTab, modalValues, brandingValues, widget.handle]);

  const handleDiscard = useCallback(() => {
    setStyleEnabled(initialStyleEnabled);
    setStyleValues(initialStyleValues);
    setBehavior(initialBehavior);
    if (isFloatingTab) setModalValues(initialModalValues);
  }, [initialStyleEnabled, initialStyleValues, initialBehavior, isFloatingTab, initialModalValues]);

  const handleBack = useCallback(() => navigate(APP_PATHS.settingsWidgets), [navigate]);

  const previewShowBoth = isFloatingTab ? Boolean(openSections.advanced) : false;
  const previewShowPopup = isFloatingTab
    ? Boolean(openSections.popupSettings) && !openSections.advanced
    : false;
  const previewShowModal = isWriteReview ? Boolean(openSections.modal) : false;

  return {
    styleEnabled,
    styleValues,
    behavior,
    modalValues,
    openSections,
    isDirty,
    previewShowPopup,
    previewShowBoth,
    previewShowModal,
    effectiveStyles,
    brandingValues,
    saving: fetcher.state === "submitting",
    handleStyleToggle,
    handleStyleChange,
    handleBehaviorChange,
    handleModalChange,
    handleReset,
    handleModalReset,
    handleResetTab,
    handleResetPopup,
    handleResetAll,
    toggleSection,
    handleSave,
    handleDiscard,
    handleBack,
  };
}
