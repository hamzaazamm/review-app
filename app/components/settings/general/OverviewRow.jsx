import { InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function OverviewRow({ label, children }) {
    return (
        <InlineStack align="space-between" blockAlign="center" gap="400">
            <Text variant="bodySm" tone="subdued">{label}</Text>
            {children}
        </InlineStack>
    );
}

OverviewRow.propTypes = {
    label: PropTypes.string.isRequired,
    children: PropTypes.node.isRequired,
};
