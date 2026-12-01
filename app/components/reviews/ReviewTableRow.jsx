import { StarRating } from "@/components/common";
import { STATUS_MAP } from "@/utils/constants/dashboard";
import { APP_PATHS } from "@/utils/constants/paths";
import { formatReviewDate } from "@/utils/helpers/dashboard";
import { sourceLabel } from "@/utils/helpers/reviews";
import {
    Avatar,
    Badge,
    BlockStack,
    Box,
    Button,
    IndexTable,
    InlineStack,
    Spinner,
    Text,
    Tooltip,
} from "@shopify/polaris";
import { DeleteIcon, ThumbsDownIcon, ThumbsUpIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import { useNavigate } from "react-router";

export default function ReviewTableRow({
    review,
    index,
    selectedResources,
    clickedRowId,
    actionRowId,
    isRowActionLoading,
    onRowClick,
    handleRowClick,
    handleRowAction,
    setDeleteTargetId,
    starColor,
}) {
    const navigate = useNavigate();
    const status = STATUS_MAP[review.status] || { tone: "default", label: review.status };
    const created = formatReviewDate(review.createdAt);
    const isNavigating = clickedRowId === review.id;
    const isBusy = isRowActionLoading && actionRowId === review.id;
    const hasMedia = review.mediaUrls?.length > 0;
    const hasVideo = Boolean(review.url);
    const hasReply = Boolean(review.publicReply);
    const reviewPreview = review.comment || "No comment.";
    const label = sourceLabel(review);

    return (
        <IndexTable.Row
            id={review.id}
            key={review.id}
            selected={selectedResources.includes(review.id)}
            position={index}
            onClick={() => handleRowClick(review.id, onRowClick)}
        >
            <IndexTable.Cell>
                <InlineStack gap="200" blockAlign="start">
                    <Avatar size="lg" name={review.name || "Customer"} />
                    <BlockStack gap="050">
                        <Text fontWeight="semibold">{review.name || "Anonymous"}</Text>
                        {review.email && (
                            <Text tone="subdued" variant="bodySm" truncate>{review.email}</Text>
                        )}
                        {review.productTitle && (
                            <Button
                                variant="plain"
                                size="slim"
                                textAlign="start"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    navigate(APP_PATHS.settingsProductDetail(review.productId));
                                }}
                            >
                                <Text variant="bodySm" tone="subdued">{review.productTitle}</Text>
                            </Button>
                        )}
                    </BlockStack>
                </InlineStack>
            </IndexTable.Cell>

            <IndexTable.Cell>
                <Box maxWidth="440px">
                    <BlockStack gap="150">
                        <StarRating rating={review.rating || 0} size="small" color={starColor} />
                        {review.title && <Text fontWeight="semibold" truncate>{review.title}</Text>}
                        <Text tone="subdued" truncate>{reviewPreview}</Text>
                        <InlineStack gap="100" wrap>
                            {hasMedia && (
                                <Badge>
                                    {review.mediaUrls.length} photo{review.mediaUrls.length === 1 ? "" : "s"}
                                </Badge>
                            )}
                            {hasVideo && <Badge>Video</Badge>}
                            {review.isVerifiedBuyer && <Badge tone="success">Verified</Badge>}
                            {hasReply && <Badge tone="info">Replied</Badge>}
                            {label !== "organic" && <Badge tone="attention">{label}</Badge>}
                        </InlineStack>
                    </BlockStack>
                </Box>
            </IndexTable.Cell>

            <IndexTable.Cell>
                <Text tone="subdued">{created}</Text>
            </IndexTable.Cell>

            <IndexTable.Cell>
                <Badge tone={status.tone}>{status.label}</Badge>
            </IndexTable.Cell>

            <IndexTable.Cell>
                <InlineStack gap="100" align="end" blockAlign="center">
                    {isNavigating || isBusy ? (
                        <Spinner size="small" />
                    ) : (
                        <>
                            <Tooltip
                                content={review.status === "published" ? "Already approved" : "Approve"}
                                dismissOnMouseOut
                            >
                                <Button
                                    icon={ThumbsUpIcon}
                                    variant="plain"
                                    tone="success"
                                    disabled={review.status === "published"}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleRowAction(review.id, "bulk_approve");
                                    }}
                                    accessibilityLabel="Approve"
                                />
                            </Tooltip>
                            <Tooltip
                                content={review.status === "rejected" ? "Already rejected" : "Reject"}
                                dismissOnMouseOut
                            >
                                <Button
                                    icon={ThumbsDownIcon}
                                    variant="plain"
                                    tone="critical"
                                    disabled={review.status === "rejected"}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleRowAction(review.id, "bulk_reject");
                                    }}
                                    accessibilityLabel="Reject"
                                />
                            </Tooltip>
                            <Tooltip content="Delete" dismissOnMouseOut>
                                <Button
                                    icon={DeleteIcon}
                                    variant="plain"
                                    tone="critical"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setDeleteTargetId(review.id);
                                    }}
                                    accessibilityLabel="Delete"
                                />
                            </Tooltip>
                        </>
                    )}
                </InlineStack>
            </IndexTable.Cell>
        </IndexTable.Row>
    );
}

ReviewTableRow.propTypes = {
    review: PropTypes.object.isRequired,
    index: PropTypes.number.isRequired,
    selectedResources: PropTypes.array.isRequired,
    clickedRowId: PropTypes.string,
    actionRowId: PropTypes.string,
    isRowActionLoading: PropTypes.bool,
    onRowClick: PropTypes.func,
    handleRowClick: PropTypes.func.isRequired,
    handleRowAction: PropTypes.func.isRequired,
    setDeleteTargetId: PropTypes.func.isRequired,
    starColor: PropTypes.string,
};
