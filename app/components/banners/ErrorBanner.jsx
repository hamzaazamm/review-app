import { Banner } from "@shopify/polaris";
import PropTypes from "prop-types";

export function ErrorBanner({ title, message, onDismiss }) {
    return (
        <Banner title={title} tone="critical" onDismiss={onDismiss}>
            {message && <p>{message}</p>}
        </Banner>
    );
}

ErrorBanner.propTypes = {
    title: PropTypes.string,
    message: PropTypes.string,
    onDismiss: PropTypes.func,
};
