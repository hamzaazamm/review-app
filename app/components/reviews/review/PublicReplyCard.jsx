import { BlockStack, Box, Button, Card, Divider, InlineStack, Text, TextField } from "@shopify/polaris";
import PropTypes from "prop-types";

export function PublicReplyCard({ value, onChange, onSave, onCancel, loading, isDirty }) {
    return (
        <Card padding="0">
            <BlockStack gap="200">
                <Box paddingBlockStart="400" paddingInline="400">
                    <Text variant="headingMd" fontWeight="semibold">
                        Public Reply
                    </Text>
                </Box>
                <Divider />
                <Box padding="400">
                    <BlockStack gap="300">
                        <Text variant="bodySm" tone="subdued">
                            Visible to customers below the review on your storefront. Use this to answer questions, thank customers, or explain how you resolved an issue.
                        </Text>
                        <TextField
                            label=""
                            labelHidden
                            value={value}
                            onChange={onChange}
                            multiline={3}
                            placeholder="Write a reply to this review..."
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
                                <Button variant="primary" onClick={onSave} loading={loading} disabled={!isDirty}>
                                    Save Reply
                                </Button>
                            </InlineStack>
                        )}
                    </BlockStack>
                </Box>
            </BlockStack>
        </Card>
    );
}

PublicReplyCard.propTypes = {
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
    onCancel: PropTypes.func.isRequired,
    loading: PropTypes.bool,
    isDirty: PropTypes.bool.isRequired,
};
