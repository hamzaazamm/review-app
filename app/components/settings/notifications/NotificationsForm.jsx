import AdminNotificationsCard from "@/components/settings/notifications/AdminNotificationsCard";
import NegativeReviewCard from "@/components/settings/notifications/NegativeReviewCard";
import { APP_PATHS } from "@/utils/constants/paths";
import { Banner, BlockStack, Link, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function NotificationsForm({ form, onChange, smtpConfigured, onResetCard1, onResetCard2 }) {
  return (
    <BlockStack gap="400">
      {!smtpConfigured && (
        <Banner tone="warning" title="SMTP not configured">
          <Text as="p" variant="bodySm">
            Admin notifications require SMTP to be set up.{" "}
            <Link url={APP_PATHS.settingsEmails}>Configure email settings →</Link>
          </Text>
        </Banner>
      )}
      <AdminNotificationsCard
        form={form}
        onChange={onChange}
        onReset={onResetCard1}
      />
      <NegativeReviewCard
        form={form}
        onChange={onChange}
        onReset={onResetCard2}
      />
    </BlockStack>
  );
}

NotificationsForm.propTypes = {
  form: PropTypes.object.isRequired,
  onChange: PropTypes.func.isRequired,
  smtpConfigured: PropTypes.bool.isRequired,
  onResetCard1: PropTypes.func.isRequired,
  onResetCard2: PropTypes.func.isRequired,
};
