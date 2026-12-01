import OverviewRow from "@/components/settings/general/OverviewRow";
import { Badge, BlockStack, Box, Button, Card, Divider, Text } from "@shopify/polaris";
import { ExternalIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export default function WidgetStatusCard({ embedEnabled, blockWidgets, themeName, embedDeepLink }) {
  const liveCount = blockWidgets.filter((w) => w.isLive).length;
  const totalCount = blockWidgets.length;
  const allLive = liveCount === totalCount && totalCount > 0;

  return (
    <Box paddingBlockStart="1200">
      <Card padding="0">
        <Box padding="400">
          <Text variant="headingMd" fontWeight="semibold">
            Widget status
          </Text>
        </Box>
        <Divider />
        <Box padding="400" background="bg-surface-secondary">
          <BlockStack gap="300">
            <OverviewRow label="App embed">
              <Badge tone={embedEnabled ? "success" : "critical"}>
                {embedEnabled ? "Active" : "Not enabled"}
              </Badge>
            </OverviewRow>
            <OverviewRow label="Live blocks">
              <Badge tone={allLive ? "success" : liveCount > 0 ? "attention" : "new"}>
                {liveCount} of {totalCount}
              </Badge>
            </OverviewRow>
            <OverviewRow label="Theme">
              <Text variant="bodySm" fontWeight="semibold">
                {themeName || "—"}
              </Text>
            </OverviewRow>
          </BlockStack>
        </Box>
        <Divider />
        <Box padding="400">
          <Button icon={ExternalIcon} url={embedDeepLink} external fullWidth>
            Open theme editor
          </Button>
        </Box>
      </Card>
    </Box>
  );
}

WidgetStatusCard.propTypes = {
  embedEnabled: PropTypes.bool.isRequired,
  blockWidgets: PropTypes.arrayOf(PropTypes.shape({
    handle: PropTypes.string.isRequired,
    isLive: PropTypes.bool.isRequired,
  })).isRequired,
  themeName: PropTypes.string.isRequired,
  embedDeepLink: PropTypes.string.isRequired,
};
