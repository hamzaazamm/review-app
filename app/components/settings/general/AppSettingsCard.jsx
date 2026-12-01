import SettingRow from "@/components/settings/layout/SettingRow";
import { Box, Card, Divider, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function AppSettingsCard({ form, onChange, saving }) {
  return (
    <Card padding="0">
      <Box padding="400">
        <Text variant="headingMd" fontWeight="semibold">App settings</Text>
      </Box>
      <Divider />
      <SettingRow
        label="Reviews"
        description="Enable or disable the review system across your storefront. Disabling hides all widgets and blocks new submissions."
        checked={form.reviewsEnabled}
        onChange={(v) => onChange("reviewsEnabled", v)}
        loading={saving}
      />
      <Divider />
      <SettingRow
        label="Allow duplicate reviews"
        description="When enabled, a customer can submit more than one review for the same product. Disable to enforce one review per customer per product."
        checked={form.allowDuplicateReviews}
        onChange={(v) => onChange("allowDuplicateReviews", v)}
        loading={saving}
      />
    </Card>
  );
}

AppSettingsCard.propTypes = {
  form: PropTypes.shape({
    reviewsEnabled: PropTypes.bool.isRequired,
    allowDuplicateReviews: PropTypes.bool.isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  saving: PropTypes.bool,
};
