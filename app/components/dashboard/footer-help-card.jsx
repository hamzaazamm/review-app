import { PUBLIC_PATHS } from "@/utils/constants/paths";
import { BlockStack, Button, Card, InlineStack, Text } from "@shopify/polaris";
import { BookOpenIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export function FooterHelpCard({ isHelpCenterLoading, onOpenHelpCenter }) {
  return (
    <Card>
      <InlineStack align="space-between" blockAlign="center" >
        <BlockStack gap="100">
          <Text as="h3" variant="headingSm">Need help?</Text>
          <Text as="p" tone="subdued">
            Learn setup best practices or contact support for account-specific help.
          </Text>
        </BlockStack>
        <InlineStack gap="200">
          <Button
            icon={BookOpenIcon}
            url={PUBLIC_PATHS.docs}
            target="_blank"
            variant="secondary"
          >
            Docs
          </Button>
          <Button
            loading={isHelpCenterLoading}
            onClick={onOpenHelpCenter}
            variant="secondary"
          >
            Open help center
          </Button>
        </InlineStack>
      </InlineStack>
    </Card>
  );
}

FooterHelpCard.propTypes = {
  isHelpCenterLoading: PropTypes.bool,
  onOpenHelpCenter: PropTypes.func.isRequired,
};

FooterHelpCard.defaultProps = {
  isHelpCenterLoading: false,
};
