import {
  BlockStack,
  Box,
  Card,
  Collapsible,
  Divider,
  Icon,
  InlineStack,
  Text,
} from "@shopify/polaris";
import { ChevronDownIcon, ChevronUpIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export function CollapsibleSectionCard({ id, title, description, open, onToggle, children, padding }) {
  return (
    <Card padding={'0'}>
      <BlockStack gap="0">
        <Box padding="400">
          <div
            role="button"
            tabIndex={0}
            style={{ cursor: "pointer" }}
            onClick={onToggle}
            onKeyDown={(e) => e.key === "Enter" && onToggle()}
          >
            <InlineStack align="space-between" blockAlign="center">
              <BlockStack gap="100">
                <Text variant="headingMd" as="h2">
                  {title}
                </Text>
                <Text tone="subdued" variant="bodySm">
                  {description}
                </Text>
              </BlockStack>
              <span>
                <Icon source={open ? ChevronUpIcon : ChevronDownIcon} tone="subdued" />
              </span>
            </InlineStack>
          </div>
        </Box>

        <Collapsible id={id} open={open}>
          <Divider />
          <Box padding={padding ?? "400"}>
            {children}
          </Box>
        </Collapsible>
      </BlockStack>
    </Card>
  );
}

CollapsibleSectionCard.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
  padding: PropTypes.string,
};
