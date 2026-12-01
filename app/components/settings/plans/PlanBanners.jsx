import { PLAN_KEYS, PLANS } from "@/utils/constants/plans";
import { Banner, BlockStack } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function PlanBanners({
    isPro,
    planName = null,
    hasNoSubscription = false,
    cancelError = null,
    showCancelled, onDismissCancelled,
    showSubscribed, onDismissSubscribed,
    showPitch, onDismissPitch,
    showUpgrade, onDismissUpgrade,
}) {
    const proPlan = PLANS.pro;
    const subscribedPlanName = planName ? (PLANS[planName]?.name ?? planName) : "Spark Pro";
    const subscribedMessage = (planName === PLAN_KEYS.PRO || isPro)
        ? "All features are unlocked. Thank you for supporting Spark Reviews!"
        : "Your subscription is active. Upgrade to Spark Pro any time to unlock all features.";

    const hasBanner =
        hasNoSubscription ||
        cancelError ||
        showCancelled ||
        showSubscribed ||
        (!isPro && showPitch) ||
        (showUpgrade && !isPro);

    if (!hasBanner) return null;

    return (
        <BlockStack gap="400">
            {hasNoSubscription && (
                <Banner tone="warning" title="Subscription required">
                    A subscription is required to use Spark Reviews. Choose a plan below to get started.
                </Banner>
            )}
            {cancelError && (
                <Banner tone="critical" title="Could not cancel subscription">
                    {cancelError}
                </Banner>
            )}
            {showCancelled && (
                <Banner tone="info" title="Subscription cancelled" onDismiss={onDismissCancelled}>
                    Your subscription has been cancelled. Re-subscribe to Spark Starter or Spark Pro
                    any time to restore access.
                </Banner>
            )}
            {showSubscribed && (
                <Banner tone="success" title={`You're on ${subscribedPlanName}`} onDismiss={onDismissSubscribed}>
                    {subscribedMessage}
                </Banner>
            )}
            {!isPro && showPitch && (
                <Banner tone="info" title="Unlock more with Spark Pro" onDismiss={onDismissPitch}>
                    Get unlimited reviews, automated email requests, coupon rewards, analytics, and more — just ${proPlan.price}/month.
                </Banner>
            )}
            {showUpgrade && !isPro && (
                <Banner tone="warning" title="Upgrade required" onDismiss={onDismissUpgrade}>
                    The feature you tried to access is only available on Spark Pro.
                </Banner>
            )}
        </BlockStack>
    );
}

PlanBanners.propTypes = {
    isPro: PropTypes.bool.isRequired,
    planName: PropTypes.string,
    hasNoSubscription: PropTypes.bool,
    cancelError: PropTypes.string,
    showCancelled: PropTypes.bool.isRequired,
    onDismissCancelled: PropTypes.func.isRequired,
    showSubscribed: PropTypes.bool.isRequired,
    onDismissSubscribed: PropTypes.func.isRequired,
    showPitch: PropTypes.bool.isRequired,
    onDismissPitch: PropTypes.func.isRequired,
    showUpgrade: PropTypes.bool.isRequired,
    onDismissUpgrade: PropTypes.func.isRequired,
};
