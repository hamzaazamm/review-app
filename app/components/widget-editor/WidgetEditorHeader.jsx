import { AppDivider } from "@/components/common";
import { Badge, Button, Card, InlineStack, Text } from "@shopify/polaris";
import { ArrowLeftIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export function WidgetEditorHeader({ widgetName, isLive, onBack }) {
  return (
    <Card padding="400">
      <InlineStack align="space-between" blockAlign="center">
        <InlineStack gap={'200'} align="start" blockAlign="center">
          <Button
            variant="plain"
            icon={ArrowLeftIcon}
            onClick={onBack}
            textAlign="start"
          >
            All Widgets
          </Button>
          <AppDivider orientation="vertical" />
          <Text variant="headingMd" as="h1" fontWeight="bold">
            {widgetName}
          </Text>
        </InlineStack>
        <Badge tone={isLive ? "success" : "neutral"}>
          {isLive ? "Active" : "Inactive"}
        </Badge>
      </InlineStack>
    </Card>
  );
}

WidgetEditorHeader.propTypes = {
  widgetName: PropTypes.string.isRequired,
  isLive: PropTypes.bool.isRequired,
  onBack: PropTypes.func.isRequired,
};
