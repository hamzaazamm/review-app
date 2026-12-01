import {
  EMAIL_TEMPLATE_PREVIEW_MODES,
  TEMPLATE_MODE_OPTIONS,
  TEMPLATE_MODES,
} from "@/utils/constants/emailTemplateModal";
import { Button } from "@shopify/polaris";
import {
  ArrowLeftIcon,
  DesktopIcon,
  MobileIcon,
} from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export default function TemplateHeader({
  activeType,
  templateMode,
  visibleTabs,
  previewMode,
  savingSample,
  styles,
  templateState,
  onBack,
  onSelectType,
  onModeChange,
  onPreviewModeChange,
  onSendSample,
}) {
  return (
    <header className={styles.header}>
      <div>
        <Button icon={ArrowLeftIcon} onClick={onBack}>
          Back to Email Settings
        </Button>
      </div>

      <nav className={styles.tabs} aria-label="Email templates">
        <select
          className={styles.modeSelect}
          value={templateMode}
          onChange={(e) => onModeChange(e.target.value)}
          aria-label="Template mode"
        >
          {TEMPLATE_MODE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>

        <span className={styles.modeDivider} aria-hidden="true" />

        {visibleTabs.map((tab) => {
          const isRemindersMode = templateMode === TEMPLATE_MODES.REMINDERS;
          const isReviewRequest = tab.type === "review_request";
          const isActiveTab = activeType === tab.type;
          const tabState = templateState[tab.type];

          return (
            <button
              key={tab.type}
              type="button"
              className={`${styles.tab} ${isActiveTab ? styles.tabActive : ""}`}
              aria-current={isActiveTab ? "page" : undefined}
              onClick={() => onSelectType(tab.type)}
            >
              {tab.label}
              {isRemindersMode && isReviewRequest && (
                <span className={styles.defaultTabLabel}>Active</span>
              )}
              {!isRemindersMode && tabState?.isSelected && (
                <span className={styles.defaultTabLabel}>Selected</span>
              )}
              {!isRemindersMode && !tabState?.isSelected && tab.isDefault && (
                <span className={styles.defaultTabLabel}>Default</span>
              )}
            </button>
          );
        })}
      </nav>

      <div className={styles.headerActions}>
        <Button
          icon={DesktopIcon}
          pressed={previewMode === EMAIL_TEMPLATE_PREVIEW_MODES.DESKTOP}
          accessibilityLabel="Desktop preview"
          onClick={() => onPreviewModeChange(EMAIL_TEMPLATE_PREVIEW_MODES.DESKTOP)}
        />
        <Button
          icon={MobileIcon}
          pressed={previewMode === EMAIL_TEMPLATE_PREVIEW_MODES.MOBILE}
          accessibilityLabel="Mobile preview"
          onClick={() => onPreviewModeChange(EMAIL_TEMPLATE_PREVIEW_MODES.MOBILE)}
        />
        <Button variant="primary" onClick={onSendSample} loading={savingSample}>
          Send sample email
        </Button>
      </div>
    </header>
  );
}

TemplateHeader.propTypes = {
  activeType: PropTypes.string.isRequired,
  templateMode: PropTypes.string.isRequired,
  visibleTabs: PropTypes.arrayOf(PropTypes.shape({
    type: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    isDefault: PropTypes.bool,
  })).isRequired,
  previewMode: PropTypes.string.isRequired,
  savingSample: PropTypes.bool,
  styles: PropTypes.object.isRequired,
  templateState: PropTypes.objectOf(PropTypes.object).isRequired,
  onBack: PropTypes.func.isRequired,
  onSelectType: PropTypes.func.isRequired,
  onModeChange: PropTypes.func.isRequired,
  onPreviewModeChange: PropTypes.func.isRequired,
  onSendSample: PropTypes.func.isRequired,
};
