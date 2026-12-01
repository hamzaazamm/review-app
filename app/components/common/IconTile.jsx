import { Box, Icon } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function IconTile({ source, tone, bgColor }) {
  return (
    <Box padding="300" borderRadius="300" background={bgColor}>
      <Icon source={source} tone={tone} />
    </Box>
  );
}

IconTile.propTypes = {
  source: PropTypes.func.isRequired,
  tone: PropTypes.string.isRequired,
  bgColor: PropTypes.string.isRequired,
};
