import { APP_PATHS } from "@/utils/constants/paths";
import { PLANS } from "@/utils/constants/plans";
import { BlockStack, List, Modal, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import { useNavigate } from "react-router";

export function UpgradeModal({ open, onClose, feature, primaryActionUrl, primaryActionContent = "View plans" }) {
  const navigate = useNavigate();

  function handleViewPlans() {
    onClose();
    if (primaryActionUrl) {
      window.top.location.href = primaryActionUrl;
      return;
    }
    navigate(APP_PATHS.plans);
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Upgrade to Spark Pro"
      primaryAction={{ content: primaryActionContent, onAction: handleViewPlans }}
      secondaryActions={[{ content: "Maybe later", onAction: onClose }]}
    >
      <Modal.Section>
        <BlockStack gap="300">
          <Text as="p" variant="bodyMd">
            <strong>{feature}</strong> is a Spark Pro feature. Upgrade to access it along with everything included in the Pro plan:
          </Text>
          <List type="bullet">
            {PLANS.pro.features.map((f) => (
              <List.Item key={f}>{f}</List.Item>
            ))}
          </List>
        </BlockStack>
      </Modal.Section>
    </Modal>
  );
}

UpgradeModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  feature: PropTypes.string.isRequired,
  primaryActionUrl: PropTypes.string,
  primaryActionContent: PropTypes.string,
};
