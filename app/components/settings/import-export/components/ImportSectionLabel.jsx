import { Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function ImportSectionLabel({ children }) {
  return (
    <Text variant="headingMd" as="h2">
      {children}
    </Text>
  );
}

ImportSectionLabel.propTypes = {
  children: PropTypes.node.isRequired,
};
