import { BlockStack, InlineStack, Text, TextField, Button, Banner, Checkbox } from "@shopify/polaris";
import PropTypes from "prop-types";
import { TEMPLATE_LABELS } from "@/utils/constants/emails";

TemplateEditor.propTypes = {
    type: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    state: PropTypes.shape({
        subject: PropTypes.string,
        bodyHtml: PropTypes.string,
        isActive: PropTypes.bool,
    }).isRequired,
    onChange: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
    onPreview: PropTypes.func.isRequired,
    saving: PropTypes.bool,
    saved: PropTypes.bool,
};

export default function TemplateEditor({ type, description, state, onChange, onSave, onPreview, saving, saved }) {
    return (
        <BlockStack gap="400">
            <InlineStack align="space-between" blockAlign="center" wrap>
                <Text variant="bodySm" tone="subdued">
                    {description}
                </Text>
                <Checkbox
                    label="Active"
                    checked={state.isActive ?? true}
                    onChange={(v) => onChange({ isActive: v })}
                />
            </InlineStack>

            <TextField
                label="Subject line"
                value={state.subject || ""}
                onChange={(v) => onChange({ subject: v })}
                autoComplete="off"
            />

            <TextField
                label="Email body (HTML)"
                value={state.bodyHtml || ""}
                onChange={(v) => onChange({ bodyHtml: v })}
                multiline={12}
                autoComplete="off"
                monospaced
            />

            {saved && <Banner tone="success">Template saved.</Banner>}

            <InlineStack align="end" gap="300">
                <Button onClick={onPreview} disabled={!state.bodyHtml}>
                    Preview
                </Button>
                <Button variant="primary" onClick={onSave} loading={saving}>
                    Save {TEMPLATE_LABELS[type] ?? "Template"}
                </Button>
            </InlineStack>
        </BlockStack>
    );
}
