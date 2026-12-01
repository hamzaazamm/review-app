import { BlockStack, Box, Button, Icon, Text } from "@shopify/polaris";
import { NoteIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export function EmptyStateCard({ heading, description, action, icon }) {
  return (
    <Box background="bg-surface" paddingBlock="1200" paddingInline="800">
      <BlockStack gap="400" align="center" inlineAlign="center">
        <div
          style={{
            background: "#f3f4f6",
            borderRadius: "50%",
            padding: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "72px",
            height: "72px",
          }}
        >
          <Icon source={icon ?? NoteIcon} tone="subdued" />
        </div>
        <BlockStack gap="100" inlineAlign="center">
          <Text variant="headingMd" alignment="center" as="h3">
            {heading}
          </Text>
          {description && (
            <Text tone="subdued" alignment="center">
              {description}
            </Text>
          )}
        </BlockStack>
        {action && (
          <Button onClick={action.onAction}>{action.content}</Button>
        )}
      </BlockStack>
    </Box>
  );
}

EmptyStateCard.propTypes = {
  heading: PropTypes.string,
  description: PropTypes.string,
  action: PropTypes.shape({
    content: PropTypes.string,
    onAction: PropTypes.func,
  }),
  icon: PropTypes.oneOfType([PropTypes.func, PropTypes.object]),
};
