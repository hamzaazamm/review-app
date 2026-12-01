import { Box, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

InfoRow.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.node.isRequired,
};

export default function InfoRow({ label, value }) {
    return (
        <Box>
            <InlineStack align="space-between" blockAlign="center">
                <Text variant="bodySm" tone="subdued">
                    {label}
                </Text>
                {typeof value === "string" ? (
                    <Text variant="bodySm">{value}</Text>
                ) : (
                    value
                )}
            </InlineStack>
        </Box>
    );
}
