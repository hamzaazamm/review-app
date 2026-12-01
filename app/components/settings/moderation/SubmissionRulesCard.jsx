import SettingRow from "@/components/settings/layout/SettingRow";
import { BlockStack, Card, Divider } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function SubmissionRulesCard({ form, onChange }) {
  return (
    <Card padding="0">
      <BlockStack gap="0">
        <SettingRow
          label="Reviews enabled"
          description="Master switch for review collection. When disabled, no new reviews can be submitted from the storefront — existing reviews are unaffected."
          checked={form.reviewsEnabled}
          onChange={() => onChange("reviewsEnabled", !form.reviewsEnabled)}
        />
        <Divider />
        <SettingRow
          label="Verified buyers only"
          description="Only customers who submitted a review via an email request link can leave reviews. Organic submissions from the widget will be blocked."
          checked={form.verifiedBuyersOnly}
          onChange={() => onChange("verifiedBuyersOnly", !form.verifiedBuyersOnly)}
        />
        <Divider />
        <SettingRow
          label="Prevent duplicate reviews"
          description="A customer can only submit one review per product. Subsequent submissions from the same email address will be rejected."
          checked={!form.allowDuplicateReviews}
          onChange={() => onChange("allowDuplicateReviews", !form.allowDuplicateReviews)}
        />
      </BlockStack>
    </Card>
  );
}

SubmissionRulesCard.propTypes = {
  form: PropTypes.shape({
    reviewsEnabled: PropTypes.bool.isRequired,
    verifiedBuyersOnly: PropTypes.bool.isRequired,
    allowDuplicateReviews: PropTypes.bool.isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
};
