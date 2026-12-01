import { APP_NAME, SUPPORT_EMAIL } from "@/utils/constants/app";
import {
  BlockStack,
  Box,
  Button,
  Card,
  InlineStack,
  Text,
} from "@shopify/polaris";
import { ClipboardIcon, EmailIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export default function ContactSupportCard({ emailCopied, onCopyEmail }) {
  return (
    <Card padding="0">
      <Box padding="400">
        <BlockStack gap="300">
          <Text variant="headingMd" fontWeight="semibold">
            Contact support
          </Text>
          <Text variant="bodySm" tone="subdued">
            Reach the {APP_NAME} team for setup help, troubleshooting, billing
            questions, or review migration. We typically reply within one
            business day.
          </Text>
          <InlineStack gap="200" align="start">
            <Button
              icon={EmailIcon}
              url={`mailto:${SUPPORT_EMAIL}`}
              variant="primary"
            >
              Email support
            </Button>
            <Button
              icon={ClipboardIcon}
              onClick={onCopyEmail}
              variant="secondary"
            >
              {emailCopied ? "Copied!" : "Copy email"}
            </Button>
          </InlineStack>
        </BlockStack>
      </Box>
    </Card>
  );
}

ContactSupportCard.propTypes = {
  emailCopied: PropTypes.bool.isRequired,
  onCopyEmail: PropTypes.func.isRequired,
};
