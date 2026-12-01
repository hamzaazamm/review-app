import { Card, BlockStack, Text, InlineStack } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function StatCard({ label, value, suffix, tone = "base", icon }) {
    return (
        <Card padding="400">
            <BlockStack gap="200">
                <InlineStack align="space-between" blockAlign="start">
                    <Text variant="bodySm" tone="subdued">{label}</Text>
                    {icon && <span style={{ color: "var(--p-color-icon-subdued)" }}>{icon}</span>}
                </InlineStack>
                <InlineStack gap="100" blockAlign="baseline">
                    <Text variant="headingXl" fontWeight="bold" tone={tone}>
                        {value ?? 0}
                    </Text>
                    {suffix && (
                        <Text variant="bodySm" tone="subdued">{suffix}</Text>
                    )}
                </InlineStack>
            </BlockStack>
        </Card>
    );
}

StatCard.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    suffix: PropTypes.string,
    tone: PropTypes.string,
    icon: PropTypes.node,
};
