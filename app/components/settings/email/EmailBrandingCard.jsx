import {
    BlockStack,
    Box,
    Card,
    Divider,
    InlineGrid,
    Text,
    TextField,
} from "@shopify/polaris";
import PropTypes from "prop-types";

EmailBrandingCard.propTypes = {
    state: PropTypes.object.isRequired,
    setters: PropTypes.object.isRequired,
};

export default function EmailBrandingCard({ state, setters }) {
    return (
        <Card>
            <BlockStack gap="400">
                <BlockStack gap="050">
                    <Text variant="headingMd" fontWeight="semibold">Email Builder</Text>
                    <Text variant="bodySm" tone="subdued">
                        Customize your email templates and branding. Branding settings apply to all templates.
                    </Text>
                </BlockStack>
                <Divider />

                <BlockStack gap="300">
                    <Text variant="headingSm" fontWeight="semibold">Email Branding</Text>
                    <InlineGrid columns={{ xs: 1, sm: 2 }} gap="300">
                        <TextField
                            label="Logo URL"
                            value={state.logoUrl}
                            onChange={setters.setLogoUrl}
                            placeholder="https://yourstore.com/logo.png"
                            autoComplete="off"
                            helpText="Hosted image URL. Use {{logo_url}} in your template to render it."
                        />
                        <TextField
                            label="CTA Button Text"
                            value={state.ctaText}
                            onChange={setters.setCtaText}
                            placeholder="Write a Review"
                            autoComplete="off"
                            helpText="Use {{cta_text}} in your template."
                        />
                    </InlineGrid>
                    <InlineGrid columns={{ xs: 1, sm: "160px 1fr" }} gap="300">
                        <TextField
                            label="Primary Color"
                            value={state.primaryColor}
                            onChange={setters.setPrimaryColor}
                            placeholder="#000000"
                            autoComplete="off"
                            helpText="Hex. Use {{primary_color}} in templates."
                            prefix={
                                <Box
                                    as="span"
                                    borderColor="border"
                                    borderWidth="025"
                                    borderRadius="050"
                                    minWidth="16px"
                                    minHeight="16px"
                                    background="bg-surface"
                                >
                                    <span
                                        style={{
                                            display: "block",
                                            width: 16,
                                            height: 16,
                                            borderRadius: 3,
                                            background: state.primaryColor || "#000000",
                                        }}
                                    />
                                </Box>
                            }
                        />
                    </InlineGrid>
                </BlockStack>
            </BlockStack>
        </Card>
    );
}
