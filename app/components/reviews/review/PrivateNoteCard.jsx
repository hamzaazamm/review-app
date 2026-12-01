import { BlockStack, Box, Button, Card, Divider, InlineStack, Text, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";

export function PrivateNoteCard({ value, onChange, onSave, onCancel, loading, isDirty }) {
    return (
        <Card padding="0">
            <BlockStack gap="200">
                <Box paddingBlockStart="400" paddingInline="400">
                    <Text variant="headingMd" fontWeight="semibold">
                        Private Note
                    </Text>
                </Box>
                <Divider />
                <Box padding="400">
                    <BlockStack gap="300">
                        <Text variant="bodySm" tone="subdued">
                            Internal only - never shown to customers.
                        </Text>
                        <TextField
                            label=""
                            labelHidden
                            value={value}
                            onChange={onChange}
                            multiline={3}
                            placeholder="Add an internal note..."
                            autoComplete="off"
                        />
                        {(isDirty || loading) && (
                            <InlineStack align="end" gap="200" blockAlign="center">
                                {isDirty && (
                                    <Text variant="bodySm" tone="subdued">
                                        Unsaved changes
                                    </Text>
                                )}
                                <Button onClick={onCancel} disabled={loading}>
                                    Cancel
                                </Button>
                                <Button onClick={onSave} loading={loading} disabled={!isDirty}>
                                    Save Note
                                </Button>
                            </InlineStack>
                        )}
                    </BlockStack>
                </Box>
            </BlockStack>
        </Card>
    );
}

PrivateNoteCard.propTypes = {
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
    onCancel: PropTypes.func.isRequired,
    loading: PropTypes.bool,
    isDirty: PropTypes.bool.isRequired,
};
