import { Badge, BlockStack, Box, Card, Page, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function ComingSoonPage({ title, description, backAction = undefined, fullWidth = false }) {
    return (
        <Page title={title} backAction={backAction} fullWidth={fullWidth}>
            <Card>
                <Box paddingBlock="1200">
                    <BlockStack gap="300" inlineAlign="center">
                        <Badge tone="info">Coming Soon</Badge>
                        <Text variant="headingMd" as="h2" alignment="center">
                            {title}
                        </Text>
                        <Text variant="bodySm" tone="subdued" as="p" alignment="center">
                            {description} This feature is under development and will be available in a
                            future update.
                        </Text>
                    </BlockStack>
                </Box>
            </Card>
        </Page>
    );
}

ComingSoonPage.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    backAction: PropTypes.object,
    fullWidth: PropTypes.bool,
};
