import {
  Badge,
  Banner,
  BlockStack,
  Box,
  Button,
  InlineGrid,
  InlineStack,
  Text,
} from "@shopify/polaris";
import PropTypes from "prop-types";

function ResultMetric({ label, value, tone }) {
  return (
    <Box padding="300" borderWidth="025" borderColor="border" borderRadius="200">
      <BlockStack gap="050">
        <Text variant="headingMd" as="p">
          {value}
        </Text>
        <InlineStack gap="150" blockAlign="center">
          <Text variant="bodySm" tone="subdued">
            {label}
          </Text>
          {tone && <Badge tone={tone}>{label}</Badge>}
        </InlineStack>
      </BlockStack>
    </Box>
  );
}

export default function ImportAppResultSummary({ result, onReset, onViewReviews }) {
  const imported = result.imported ?? 0;
  const skipped = result.skipped ?? 0;
  const issues = result.errors?.length ?? 0;

  return (
    <BlockStack gap="300">
      {imported > 0 && (
        <Banner
          title={`${imported} review${imported !== 1 ? "s" : ""} imported`}
          tone="success"
        >
          <p>Your imported reviews are now available in the Reviews page.</p>
        </Banner>
      )}

      <InlineGrid columns={{ xs: 1, sm: 3 }} gap="300">
        <ResultMetric label="imported" value={imported} />
        <ResultMetric label="skipped" value={skipped} />
        <ResultMetric label="issues" value={issues} />
      </InlineGrid>

      {issues > 0 && (
        <Banner title={`${issues} row${issues !== 1 ? "s" : ""} need review`} tone="warning">
          <BlockStack gap="150">
            {result.errors.slice(0, 5).map((error) => (
              <Text key={error} variant="bodySm" as="p">
                {error}
              </Text>
            ))}
          </BlockStack>
        </Banner>
      )}

      <InlineStack gap="200">
        <Button onClick={onReset}>Import another file</Button>
        <Button variant="primary" onClick={onViewReviews}>
          View reviews
        </Button>
      </InlineStack>
    </BlockStack>
  );
}

ResultMetric.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  tone: PropTypes.string,
};

ImportAppResultSummary.propTypes = {
  result: PropTypes.object.isRequired,
  onReset: PropTypes.func.isRequired,
  onViewReviews: PropTypes.func.isRequired,
};
