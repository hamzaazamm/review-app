import InfoRow from "@/components/common/InfoRow";
import { BlockStack, Box, Button, Card, Divider, InlineStack, Text } from "@shopify/polaris";
import { ClipboardIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export function ReviewerCard({ review, onCopyEmail }) {
    const emailValue = review.email ? (
        <InlineStack gap="100" blockAlign="center">
            <Text variant="bodySm">{review.email}</Text>
            <Button
                icon={ClipboardIcon}
                variant="plain"
                size="slim"
                onClick={onCopyEmail}
                accessibilityLabel="Copy email"
            />
        </InlineStack>
    ) : "-";

    return (
        <Card padding="0">
            <BlockStack gap="200">
                <Box paddingBlockStart="400" paddingInline="400">
                    <Text variant="headingMd" fontWeight="semibold">
                        Reviewer
                    </Text>
                </Box>
                <Divider />
                <Box padding="400">
                    <BlockStack gap="200">
                        <InfoRow label="Name" value={review.name || "-"} />
                        <InfoRow label="Email" value={emailValue} />
                        <InfoRow label="Verified" value={review.isVerifiedBuyer ? "Yes" : "No"} />
                    </BlockStack>
                </Box>
            </BlockStack>
        </Card>
    );
}

ReviewerCard.propTypes = {
    review: PropTypes.shape({
        name: PropTypes.string,
        email: PropTypes.string,
        isVerifiedBuyer: PropTypes.bool,
    }).isRequired,
    onCopyEmail: PropTypes.func.isRequired,
};
