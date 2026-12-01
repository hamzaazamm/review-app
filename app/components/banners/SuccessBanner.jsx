import { Banner } from "@shopify/polaris";
import PropTypes from "prop-types";

export function SuccessBanner({ title, message, onDismiss }) {
    return (
        <Banner title={title} tone="success" onDismiss={onDismiss}>
            {message && <p>{message}</p>}
        </Banner>
    );
}

SuccessBanner.propTypes = {
    title: PropTypes.string,
    message: PropTypes.string,
    onDismiss: PropTypes.func,
};
