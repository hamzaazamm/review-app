import { BlockStack, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

VariableList.propTypes = {
    variables: PropTypes.arrayOf(
        PropTypes.shape({ name: PropTypes.string, desc: PropTypes.string })
    ).isRequired,
};

export default function VariableList({ variables }) {
    return (
        <BlockStack gap="200">
            {variables.map(({ name, desc }) => (
                <InlineStack key={name} align="space-between" wrap>
                    <Text variant="bodySm" fontWeight="semibold">
                        <code style={{ background: "#f3f3f3", padding: "1px 4px", borderRadius: 3, fontSize: 12 }}>
                            {name}
                        </code>
                    </Text>
                    <Text variant="bodySm" tone="subdued">
                        {desc}
                    </Text>
                </InlineStack>
            ))}
        </BlockStack>
    );
}
