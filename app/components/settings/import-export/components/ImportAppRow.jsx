import {
  BlockStack,
  Box,
  Button,
  InlineStack,
  Text,
} from "@shopify/polaris";
import PropTypes from "prop-types";

export default function ImportAppRow({ app, onImport }) {
  return (
    <Box
      padding="300"
      borderWidth="025"
      borderColor="border"
      borderRadius="200"
      background="bg-surface-secondary"
    >
      <InlineStack align="space-between" blockAlign="center" gap="400">
        <InlineStack gap="300" blockAlign="center">
          <Box
            width="36px"
            minHeight="36px"
            borderRadius="200"
            overflowX="hidden"
            overflowY="hidden"
            background="bg-surface"
            borderWidth="025"
            borderColor="border"
          >
            <InlineStack align="center" blockAlign="center">
              <img
                src={app.logo}
                alt={app.name}
                width={24}
                height={24}
                style={{ display: "block" }}
              />
            </InlineStack>
          </Box>
          <BlockStack gap="050">
            <Text variant="headingSm" fontWeight="semibold">
              {app.name}
            </Text>
            <Text variant="bodySm" tone="subdued">
              {app.description}
            </Text>
          </BlockStack>
        </InlineStack>
        {app.available ? (
          <Button variant="primary" onClick={() => onImport(app.key)}>
            Import
          </Button>
        ) : (
          <Button disabled>Coming soon</Button>
        )}
      </InlineStack>
    </Box>
  );
}

ImportAppRow.propTypes = {
  app: PropTypes.shape({
    name: PropTypes.string.isRequired,
    key: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    available: PropTypes.bool.isRequired,
    logo: PropTypes.string,
  }).isRequired,
  onImport: PropTypes.func.isRequired,
};
