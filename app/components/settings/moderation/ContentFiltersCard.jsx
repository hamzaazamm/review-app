import {
  BlockStack,
  Box,
  Card,
  Divider,
  Text,
  TextField,
} from "@shopify/polaris";
import PropTypes from "prop-types";

export default function ContentFiltersCard({ form, onChange }) {
  return (
    <Card padding="0">
      <Box paddingBlockStart="400" paddingBlockEnd="200" paddingInline="400">
        <Text variant="headingMd" as="h2">Content filters</Text>
      </Box>
      <Divider />
      <Box padding="400">
        <BlockStack gap="400">
          <TextField
            label="Blocked keywords"
            value={form.blockedKeywords}
            onChange={(value) => onChange("blockedKeywords", value)}
            multiline={5}
            autoComplete="off"
            helpText="One keyword per line. Reviews containing these words will be held for manual review regardless of your publishing mode."
            placeholder={"spam\nfake\nrefund"}
          />
          <TextField
            label="Minimum review length"
            value={String(form.minReviewLength)}
            onChange={(value) => onChange("minReviewLength", Math.max(0, parseInt(value || "0", 10)))}
            type="number"
            autoComplete="off"
            helpText="Minimum number of characters required in the review body. Set to 0 to disable."
            suffix="characters"
          />
        </BlockStack>
      </Box>
    </Card>
  );
}

ContentFiltersCard.propTypes = {
  form: PropTypes.shape({
    blockedKeywords: PropTypes.string.isRequired,
    minReviewLength: PropTypes.number.isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
};
