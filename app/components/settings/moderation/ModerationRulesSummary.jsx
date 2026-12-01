import { countKeywords } from "@/utils/helpers/moderation";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import { Badge, BlockStack, Box, Card, Divider, InlineStack, Link, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

function RuleRow({ label, badge, badgeTone, offLabel = "—" }) {
  return (
    <InlineStack align="space-between" blockAlign="center">
      <Text variant="bodySm" tone="subdued">{label}</Text>
      {badge
        ? <Badge tone={badgeTone}>{badge}</Badge>
        : <Text variant="bodySm" tone="subdued">{offLabel}</Text>
      }
    </InlineStack>
  );
}

RuleRow.propTypes = {
  label: PropTypes.string.isRequired,
  badge: PropTypes.string,
  badgeTone: PropTypes.string,
  offLabel: PropTypes.string,
};

export default function ModerationRulesSummary({ form }) {
  const keywordCount = countKeywords(form.blockedKeywords);

  return (
    <Card padding="0">
      <BlockStack gap="0">
        <Box paddingBlockStart="400" paddingBlockEnd="300" paddingInline="400">
          <Text variant="headingMd" as="h2">Active rules</Text>
        </Box>
        <Divider />
        <Box padding="400">
          <BlockStack gap="300">
            <RuleRow
              label="Reviews"
              badge={form.reviewsEnabled ? "Enabled" : "Disabled"}
              badgeTone={form.reviewsEnabled ? "success" : "critical"}
            />
            <RuleRow
              label="Mode"
              badge={form.moderationMode === "auto_publish" ? "Auto-publish" : "Manual review"}
              badgeTone={form.moderationMode === "auto_publish" ? "success" : "warning"}
            />
            <RuleRow
              label="Min rating"
              badge={form.moderationMode === "manual" ? null : `${form.minRatingToPublish}★ +`}
              badgeTone="info"
              offLabel="N/A"
            />
            <RuleRow
              label="Keyword filter"
              badge={keywordCount > 0 ? `${keywordCount} keyword${keywordCount > 1 ? "s" : ""}` : null}
              badgeTone="attention"
            />
            <RuleRow
              label="Min length"
              badge={form.minReviewLength > 0 ? `${form.minReviewLength} chars` : null}
              badgeTone="attention"
            />
            <RuleRow
              label="Verified only"
              badge={form.verifiedBuyersOnly ? "On" : null}
              badgeTone="success"
            />
            <RuleRow
              label="No duplicates"
              badge={!form.allowDuplicateReviews ? "On" : null}
              badgeTone="success"
            />
          </BlockStack>
        </Box>
        <Divider />
        <Box paddingBlock="300" paddingInline="400">
          <Link url={PUBLIC_PATHS.helpModeration} target="_blank">
            <Text variant="bodySm" tone="subdued">Moderation guide →</Text>
          </Link>
        </Box>
      </BlockStack>
    </Card>
  );
}

ModerationRulesSummary.propTypes = {
  form: PropTypes.shape({
    reviewsEnabled: PropTypes.bool.isRequired,
    moderationMode: PropTypes.string.isRequired,
    minRatingToPublish: PropTypes.number.isRequired,
    blockedKeywords: PropTypes.string.isRequired,
    minReviewLength: PropTypes.number.isRequired,
    verifiedBuyersOnly: PropTypes.bool.isRequired,
    allowDuplicateReviews: PropTypes.bool.isRequired,
  }).isRequired,
};
