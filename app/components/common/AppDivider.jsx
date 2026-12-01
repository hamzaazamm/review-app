import { Box, Divider } from "@shopify/polaris";
import PropTypes from "prop-types";

export function AppDivider({ orientation = "horizontal" }) {
  if (orientation === "vertical") {
    return <Box borderInlineStartWidth="025" borderColor="border" minHeight="20px" />;
  }
  return <Divider />;
}

AppDivider.propTypes = {
  orientation: PropTypes.oneOf(["horizontal", "vertical"]),
};
