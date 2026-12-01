import { EMAIL_TEMPLATE_PREVIEW_MODES } from "@/utils/constants/emailTemplateModal";
import { BlockStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function TemplatePreviewPane({ isActive, preview, previewMode, styles }) {
  return (
    <section className={styles.preview} aria-label="Live email preview">
      {isActive === false && (
        <div className={styles.disabledOverlay}>
          <span className={styles.disabledLabel}>Template is disabled</span>
        </div>
      )}
      <div className={`${styles.emailClient} ${previewMode === EMAIL_TEMPLATE_PREVIEW_MODES.MOBILE ? styles.emailClientMobile : ""}`}>
        <div className={styles.emailChrome}>
          <BlockStack gap="050">
            <Text variant="bodySm" tone="subdued">Subject</Text>
            <Text variant="bodyMd" fontWeight="semibold">{preview.subject}</Text>
          </BlockStack>
        </div>
        <div className={styles.emailHtml} dangerouslySetInnerHTML={{ __html: preview.html }} />
      </div>
    </section>
  );
}

TemplatePreviewPane.propTypes = {
  isActive: PropTypes.bool,
  preview: PropTypes.shape({
    subject: PropTypes.string,
    html: PropTypes.string,
  }).isRequired,
  previewMode: PropTypes.string.isRequired,
  styles: PropTypes.object.isRequired,
};
