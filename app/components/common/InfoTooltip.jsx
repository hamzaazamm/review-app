import { Icon, Tooltip } from "@shopify/polaris";
import { InfoIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export default function InfoTooltip({ content }) {
  return (
    <Tooltip content={content} dismissOnMouseOut>
      <Icon source={InfoIcon} tone="subdued" />
    </Tooltip>
  );
}

InfoTooltip.propTypes = { content: PropTypes.string.isRequired };
