import { APP_PATHS } from "@/utils/constants/paths";
import { getWidgetButtonLabel } from "@/utils/helpers/widgets";
import { Badge, BlockStack, Box, Button, Card, InlineStack, Text } from "@shopify/polaris";
import { CheckIcon, EditIcon, ExternalIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import { useCallback, useState } from "react";
import { useNavigate, useNavigation } from "react-router";

const PREVIEW_HEIGHT = 250;
const PREVIEW_PADDING = 5;

export function WidgetCard({ widget, themeName }) {
  const navigate = useNavigate();
  const navigation = useNavigation();
  const [installLoading, setInstallLoading] = useState(false);

  const isNavigatingToEditor =
    navigation.state === "loading" &&
    navigation.location?.pathname === APP_PATHS.widgetEditor(widget.handle);

  const handleInstall = useCallback(() => {
    setInstallLoading(true);
    window.open(widget.installUrl, "_blank", "noopener,noreferrer");
    setTimeout(() => setInstallLoading(false), 1500);
  }, [widget.installUrl]);

  const handleCustomize = useCallback(() => {
    navigate(APP_PATHS.widgetEditor(widget.handle));
  }, [navigate, widget.handle]);

  return (
    <div style={{ height: "100%" }}>
      <Card padding="0">
        <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
          <Box
            background="bg-surface-secondary"
            borderStartStartRadius="300"
            borderStartEndRadius="300"
            overflow="hidden"
          >
            <div
              style={{
                height: PREVIEW_HEIGHT,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: PREVIEW_PADDING,
              }}
            >
              <img
                src={widget.image}
                alt={widget.title}
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            </div>
          </Box>

          <Box padding="400" width="100%">
            <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
              <BlockStack gap="150">
                <InlineStack align="space-between" blockAlign="center">
                  <Text variant="headingMd" as="h3">
                    {widget.title}
                  </Text>
                  <Badge tone={widget.isLive ? "success" : "new"}>
                    {widget.isLive ? "Live" : "Not added"}
                  </Badge>
                </InlineStack>

                <InlineStack gap="150">
                  <Badge tone={widget.type === "embed" ? "info" : "attention"}>
                    {widget.type === "embed" ? "App Embed" : "Theme Block"}
                  </Badge>
                </InlineStack>

                <Text variant="bodyMd" tone="subdued">
                  {widget.description}
                </Text>
              </BlockStack>

              <div style={{ marginTop: "auto", paddingTop: "16px" }}>
                <InlineStack gap="200">
                  <Button
                    icon={widget.isLive ? CheckIcon : ExternalIcon}
                    variant={widget.isLive ? "secondary" : "primary"}
                    tone={widget.isLive ? "success" : undefined}
                    size="slim"
                    disabled={widget.isLive}
                    loading={installLoading}
                    onClick={handleInstall}
                  >
                    {getWidgetButtonLabel(widget.isLive, themeName)}
                  </Button>
                  <Button icon={EditIcon} size="slim" onClick={handleCustomize} loading={isNavigatingToEditor}>
                    Customize
                  </Button>
                </InlineStack>
              </div>
            </div>
          </Box>
        </div>
      </Card>
    </div>
  );
}

WidgetCard.propTypes = {
  themeName: PropTypes.string,
  widget: PropTypes.shape({
    handle: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    image: PropTypes.string.isRequired,
    type: PropTypes.oneOf(["block", "embed"]).isRequired,
    isLive: PropTypes.bool.isRequired,
    installUrl: PropTypes.string.isRequired,
  }).isRequired,
};