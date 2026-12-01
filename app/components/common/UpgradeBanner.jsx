import { APP_PATHS } from "@/utils/constants/paths";
import { Banner } from "@shopify/polaris";
import PropTypes from "prop-types";
import { useNavigate } from "react-router";

export function UpgradeBanner({ feature, onDismiss }) {
    const navigate = useNavigate();

    return (
        <Banner
            tone="warning"
            title={`${feature} requires Spark Pro`}
            action={{
                content: "View plans",
                onAction: () => navigate(APP_PATHS.plans),
            }}
            onDismiss={onDismiss}
        >
            Upgrade to Spark Pro to unlock this feature and everything else in the Pro plan.
        </Banner>
    );
}

UpgradeBanner.propTypes = {
    feature: PropTypes.string.isRequired,
    onDismiss: PropTypes.func,
};
