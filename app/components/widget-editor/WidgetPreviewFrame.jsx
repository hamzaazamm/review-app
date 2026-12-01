import { AppDivider } from "@/components/common";
import { buildPreviewHtml } from "@/components/widget-editor/preview-html";
import {
  BlockStack,
  Box,
  Button,
  ButtonGroup,
  Card,
  InlineStack,
  Text,
} from "@shopify/polaris";
import { DesktopIcon, ExternalIcon, MobileIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export function WidgetPreviewFrame({ widget, styles, behavior, isLive, actionUrl, previewShowPopup, previewShowBoth, previewShowModal, onModalClose, onModalOpen }) {
  const [device, setDevice] = useState("desktop");
  const [iframeHeight, setIframeHeight] = useState(600);
  const [viewportHeight, setViewportHeight] = useState(760);
  const iframeRef = useRef(null);

  const html = useMemo(
    () => buildPreviewHtml(widget.handle, styles, behavior, { showPopup: previewShowPopup, showBoth: previewShowBoth, showModal: previewShowModal }),
    [widget.handle, styles, behavior, previewShowPopup, previewShowBoth, previewShowModal],
  );

  useEffect(() => {
    function handleMessage(e) {
      if (e.data?.type === "resize" && typeof e.data.height === "number") {
        setIframeHeight(Math.max(200, e.data.height + 40));
      }
      if (e.data?.type === "spark:wr-close-modal" && onModalClose) {
        onModalClose();
      }
      if (e.data?.type === "spark:wr-open-modal" && onModalOpen) {
        onModalOpen();
      }
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [onModalClose, onModalOpen]);

  useEffect(() => {
    setViewportHeight(window.innerHeight);

    function handleResize() {
      setViewportHeight(window.innerHeight);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleDesktop = useCallback(() => setDevice("desktop"), []);
  const handleMobile = useCallback(() => setDevice("mobile"), []);

  const showingPopup = previewShowBoth || previewShowPopup || previewShowModal;

  return (
    <Card>
      <BlockStack gap="200">
        <InlineStack align="space-between" blockAlign="center">
          <Text variant="headingSm" as="h3">
            Live Preview
          </Text>
          <InlineStack gap="200" blockAlign="center">
            <ButtonGroup variant="segmented">
              <Button
                size="slim"
                pressed={device === "desktop"}
                onClick={handleDesktop}
                accessibilityLabel="Desktop preview"
                icon={DesktopIcon}
              />
              <Button
                size="slim"
                pressed={device === "mobile"}
                onClick={handleMobile}
                accessibilityLabel="Mobile preview"
                icon={MobileIcon}
              />
            </ButtonGroup>
            <AppDivider orientation="vertical" />
            <Button
              size="slim"
              icon={ExternalIcon}
              url={actionUrl}
              external
            >
              {isLive ? "View on store" : "Add to theme"}
            </Button>
          </InlineStack>
        </InlineStack>

        <Box background="bg-surface-secondary" borderRadius="200" padding="300">
          <div
            style={{
              maxWidth: device === "mobile" ? 390 : "100%",
              margin: "0 auto",
              transition: "max-width 0.2s ease",
              borderRadius: 10,
              overflow: "hidden",
              background: "#fff",
              boxShadow: "0 1px 0 rgba(0,0,0,0.06)",
            }}
          >
            <iframe
              ref={iframeRef}
              srcDoc={html}
              sandbox="allow-scripts"
              style={{
                width: "100%",
                height: `${Math.max(iframeHeight, viewportHeight - 160)}px`,
                minHeight: showingPopup ? "700px" : "420px",
                border: "none",
                display: "block",
              }}
              title={`${widget.title} preview`}
            />
          </div>
        </Box>
      </BlockStack>
    </Card>
  );
}

WidgetPreviewFrame.propTypes = {
  widget: PropTypes.shape({
    handle: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
  styles: PropTypes.object.isRequired,
  behavior: PropTypes.object.isRequired,
  isLive: PropTypes.bool.isRequired,
  actionUrl: PropTypes.string.isRequired,
  previewShowPopup: PropTypes.bool,
  previewShowBoth: PropTypes.bool,
  previewShowModal: PropTypes.bool,
  onModalClose: PropTypes.func,
  onModalOpen: PropTypes.func,
};
