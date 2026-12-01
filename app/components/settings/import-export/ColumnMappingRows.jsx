import { Badge, BlockStack, InlineStack, Select, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function ColumnMappingRows({ fields, headerOptions, columnMap, onChange, labelWidth = 180 }) {
    return (
        <BlockStack gap="300">
            {fields.map((field) => (
                <div
                    key={field.key}
                    style={{ display: "flex", gap: 16, alignItems: "center" }}
                >
                    <div style={{ width: labelWidth, flexShrink: 0 }}>
                        <InlineStack gap="100" blockAlign="center">
                            <Text variant="bodySm">{field.label}</Text>
                            {field.required && <Badge tone="attention">Required</Badge>}
                        </InlineStack>
                    </div>
                    <div style={{ flex: 1 }}>
                        <Select
                            label={field.label}
                            labelHidden
                            options={headerOptions}
                            value={columnMap[field.key] || ""}
                            onChange={(value) => onChange(field.key, value)}
                        />
                    </div>
                </div>
            ))}
        </BlockStack>
    );
}

ColumnMappingRows.propTypes = {
    fields: PropTypes.arrayOf(PropTypes.object).isRequired,
    headerOptions: PropTypes.arrayOf(PropTypes.object).isRequired,
    columnMap: PropTypes.object.isRequired,
    onChange: PropTypes.func.isRequired,
    labelWidth: PropTypes.number,
};
