import InfoRow from "@/components/common/InfoRow";
import { formatFullDate } from "@/utils/helpers/dashboard";
import { BlockStack, Box, Card, Divider, Link, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

function dateValue(value) {
    return value ? formatFullDate(value) : "-";
}

export function ReviewInfoCard({ review, date, productAdminUrl, orderAdminUrl }) {
    const productValue = productAdminUrl ? (
        <Link url={productAdminUrl} target="_blank">
            {review.productTitle || review.productId}
        </Link>
    ) : (review.productTitle || "-");

    const orderValue = orderAdminUrl ? (
        <Link url={orderAdminUrl} target="_blank">
            #{review.orderId}
        </Link>
    ) : `#${review.orderId}`;

    return (
        <Card padding="0">
            <BlockStack gap="200">
                <Box paddingBlockStart="400" paddingInline="400">
                    <Text variant="headingMd" fontWeight="semibold">
                        Review Info
                    </Text>
                </Box>
                <Divider />
                <Box padding="400">
                    <BlockStack gap="200">
                        <InfoRow label="Product" value={productValue} />
                        <InfoRow label="Submitted" value={date} />
                        <InfoRow label="Updated" value={dateValue(review.updatedAt)} />
                        <InfoRow label="Source" value={review.source || "organic"} />
                        <InfoRow label="Imported from" value={review.importedFrom || "-"} />
                        <InfoRow label="Helpful votes" value={String(review.helpfulCount ?? 0)} />
                        <InfoRow label="Review ID" value={review.id} />
                        {review.orderId && <InfoRow label="Order" value={orderValue} />}
                    </BlockStack>
                </Box>
            </BlockStack>
        </Card>
    );
}

ReviewInfoCard.propTypes = {
    review: PropTypes.shape({
        id: PropTypes.string,
        productId: PropTypes.string,
        productTitle: PropTypes.string,
        source: PropTypes.string,
        importedFrom: PropTypes.string,
        orderId: PropTypes.string,
        helpfulCount: PropTypes.number,
        updatedAt: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
    }).isRequired,
    date: PropTypes.string.isRequired,
    productAdminUrl: PropTypes.string,
    orderAdminUrl: PropTypes.string,
};
