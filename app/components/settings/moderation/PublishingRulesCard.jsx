import { MIN_RATING_OPTIONS, MODERATION_MODE_OPTIONS } from "@/utils/constants/moderation";
import {
  BlockStack,
  Box,
  Card,
  Divider,
  Select,
  Text,
} from "@shopify/polaris";
import PropTypes from "prop-types";

const MODERATION_SELECT_OPTIONS = MODERATION_MODE_OPTIONS.map((o) => ({ label: o.label, value: o.value }));
const MIN_RATING_SELECT_OPTIONS = MIN_RATING_OPTIONS.map((o) => ({ label: o.label, value: String(o.value) }));

export default function PublishingRulesCard({ form, onChange }) {
  const activeModeOption = MODERATION_MODE_OPTIONS.find((o) => o.value === form.moderationMode);
  const isManual = form.moderationMode === "manual";

  return (
    <Card padding="0">
      <Box paddingBlockStart="400" paddingBlockEnd="200" paddingInline="400">
        <Text variant="headingMd" as="h2">Publishing rules</Text>
      </Box>
      <Divider />
      <Box padding="400">
        <BlockStack gap="400">
          <Select
            label="Moderation mode"
            options={MODERATION_SELECT_OPTIONS}
            value={form.moderationMode}
            onChange={(value) => onChange("moderationMode", value)}
            helpText={activeModeOption?.helpText}
          />
          <Select
            label="Minimum rating to auto-publish"
            options={MIN_RATING_SELECT_OPTIONS}
            value={String(form.minRatingToPublish)}
            onChange={(value) => onChange("minRatingToPublish", parseInt(value, 10))}
            helpText={
              isManual
                ? "Not used in manual mode — all reviews require approval."
                : "Reviews below this rating are held for manual review even in auto-publish mode."
            }
            disabled={isManual}
          />
          {!isManual && form.minRatingToPublish > 1 && (
            <Box
              padding="300"
              borderWidth="025"
              borderColor="border"
              borderRadius="200"
              background="bg-surface-secondary"
            >
              <Text variant="bodySm" tone="subdued">
                Reviews with <strong>{form.minRatingToPublish} stars or above</strong> will be published
                automatically. Lower-rated reviews will be held as <strong>pending</strong> for your approval.
              </Text>
            </Box>
          )}
        </BlockStack>
      </Box>
    </Card>
  );
}

PublishingRulesCard.propTypes = {
  form: PropTypes.shape({
    moderationMode: PropTypes.string.isRequired,
    minRatingToPublish: PropTypes.number.isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
};
