import { BlockStack, Button, Card, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import { QUICK_ACTIONS } from "@/utils/constants/dashboard";

export default function QuickActionsCard({ onNavigate, isActionLoading }) {
    return (
        <Card padding="400">
            <BlockStack gap="400">
                <Text variant="headingMd" fontWeight="semibold">
                    Quick Actions
                </Text>
                <BlockStack gap="300">
                    {QUICK_ACTIONS.map((action) => (
                        <Button
                            key={action.path}
                            variant="secondary"
                            fullWidth
                            loading={isActionLoading(action.path)}
                            onClick={() => onNavigate(action.path)}
                        >
                            {action.label}
                        </Button>
                    ))}
                </BlockStack>
            </BlockStack>
        </Card>
    );
}

QuickActionsCard.propTypes = {
    onNavigate: PropTypes.func.isRequired,
    isActionLoading: PropTypes.func.isRequired,
};
