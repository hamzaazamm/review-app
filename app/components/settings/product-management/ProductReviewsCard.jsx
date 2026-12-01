import { EmptyStateCard, StarRating } from "@/components/common";
import StatusToggle from "@/components/common/StatusToggle";
import { STATUS_MAP } from "@/utils/constants/dashboard";
import { PRODUCT_DETAIL_REVIEW_HEADINGS } from "@/utils/constants/settings";
import { formatFullDate } from "@/utils/helpers/dashboard";
import {
  Badge,
  BlockStack,
  Box,
  Button,
  Card,
  Divider,
  IndexTable,
  InlineStack,
  Text,
  Tooltip,
} from "@shopify/polaris";
import { DeleteIcon, EditIcon, StarFilledIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";

export default function ProductReviewsCard({ reviews, starColor, onEdit, onDelete, onToggle, fetcher }) {
  const isToggleLoading = (reviewId) =>
    fetcher.state !== "idle" &&
    fetcher.formData?.get("intent") === "toggle" &&
    fetcher.formData?.get("reviewId") === reviewId;

  const rowMarkup = reviews.map((review, index) => {
    const status = STATUS_MAP[review.status] ?? { tone: "default", label: review.status };

    return (
      <IndexTable.Row id={review.id} key={review.id} position={index}>
        <IndexTable.Cell>
          <BlockStack gap="050">
            <Text fontWeight="semibold">{review.name || "Anonymous"}</Text>
            {review.email && (
              <Text variant="bodySm" tone="subdued">
                {review.email}
              </Text>
            )}
            {review.isVerifiedBuyer && (
              <Badge tone="success" size="small">Verified</Badge>
            )}
          </BlockStack>
        </IndexTable.Cell>

        <IndexTable.Cell>
          <StarRating rating={review.rating || 0} size="small" color={starColor} />
        </IndexTable.Cell>

        <IndexTable.Cell>
          <div style={{ maxWidth: 240 }}>
            <Text tone="subdued">
              <span style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {review.comment || "-"}
              </span>
            </Text>
          </div>
        </IndexTable.Cell>

        <IndexTable.Cell>
          <Badge tone={status.tone}>{status.label}</Badge>
        </IndexTable.Cell>

        <IndexTable.Cell>
          <Text tone="subdued">{review.createdAt ? formatFullDate(review.createdAt) : "-"}</Text>
        </IndexTable.Cell>

        <IndexTable.Cell>
          {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
          <div onClick={(e) => e.stopPropagation()}>
            <InlineStack gap="200" blockAlign="center">
              <Tooltip content={review.status === "published" ? "Unpublish review" : "Publish review"}>
                <span>
                  <StatusToggle
                    checked={review.status === "published"}
                    loading={isToggleLoading(review.id)}
                    onChange={() => onToggle(review)}
                  />
                </span>
              </Tooltip>
              <Button
                icon={EditIcon}
                variant="plain"
                onClick={() => onEdit(review)}
                accessibilityLabel="Edit review"
              />
              <Button
                icon={DeleteIcon}
                variant="plain"
                tone="critical"
                onClick={() => onDelete(review.id)}
                accessibilityLabel="Delete review"
              />
            </InlineStack>
          </div>
        </IndexTable.Cell>
      </IndexTable.Row>
    );
  });

  return (
    <Card padding="0">
      <BlockStack gap="0">
        <Box paddingBlock="400" paddingInline="400">
          <InlineStack align="space-between" blockAlign="center">
            <Text variant="headingMd" as="h2">
              Reviews
            </Text>
            {reviews.length > 0 && (
              <Badge tone="success">{reviews.length}</Badge>
            )}
          </InlineStack>
        </Box>
        <Divider />
        {reviews.length === 0 ? (
          <EmptyStateCard
            heading="No reviews yet"
            description="Reviews will appear here once customers submit them."
            icon={StarFilledIcon}
          />
        ) : (
          <IndexTable
            resourceName={{ singular: "review", plural: "reviews" }}
            itemCount={reviews.length}
            selectable={false}
            headings={PRODUCT_DETAIL_REVIEW_HEADINGS}
          >
            {rowMarkup}
          </IndexTable>
        )}
      </BlockStack>
    </Card>
  );
}

ProductReviewsCard.propTypes = {
  reviews: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string,
      email: PropTypes.string,
      rating: PropTypes.number,
      comment: PropTypes.string,
      status: PropTypes.string,
      isVerifiedBuyer: PropTypes.bool,
      createdAt: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
    })
  ).isRequired,
  starColor: PropTypes.string.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onToggle: PropTypes.func.isRequired,
  fetcher: PropTypes.object.isRequired,
};
