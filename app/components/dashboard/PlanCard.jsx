import { Badge, BlockStack, Button, Card, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import { APP_PATHS } from "@/utils/constants/paths";

export default function PlanCard({ planConfig, isPro, onNavigate, upgradeLoading }) {
    return (
        <Card padding="400">
            <BlockStack gap="300">
                <InlineStack align="space-between" blockAlign="center">
                    <Text variant="headingMd" fontWeight="semibold">
                        Your Plan
                    </Text>
                    <Badge tone={isPro ? "success" : "new"}>
                        {planConfig.name}
                    </Badge>
                </InlineStack>
                {isPro ? (
                    <Text tone="subdued">
                        You&apos;re on Spark Pro &mdash; all features unlocked.
                    </Text>
                ) : (
                    <>
                        <Text tone="subdued">
                            Upgrade to Spark Pro to unlock unlimited reviews,
                            email automation, coupons, and more.
                        </Text>
                        <Button
                            variant="primary"
                            loading={upgradeLoading}
                            onClick={() => onNavigate(APP_PATHS.plans)}
                        >
                            Upgrade &mdash; $7.99/mo
                        </Button>
                    </>
                )}
            </BlockStack>
        </Card>
    );
}

PlanCard.propTypes = {
    planConfig: PropTypes.shape({
        name: PropTypes.string,
    }).isRequired,
    upgradeLoading: PropTypes.bool,
    isPro: PropTypes.bool.isRequired,
    onNavigate: PropTypes.func.isRequired,
};
