import { BlockStack, Button, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function TemplateSchedulingCallout({ styles, onManageScheduling }) {
  return (
    <div className={styles.callout}>
      <BlockStack gap="100">
        <Text variant="bodySm" tone="subdued">
          Email format and sending schedule are managed in Request Scope and Request Scheduling.
        </Text>
        {onManageScheduling && (
          <Button variant="plain" onClick={onManageScheduling}>
            Manage request scheduling
          </Button>
        )}
      </BlockStack>
    </div>
  );
}

TemplateSchedulingCallout.propTypes = {
  styles: PropTypes.shape({ callout: PropTypes.string }).isRequired,
  onManageScheduling: PropTypes.func,
};
