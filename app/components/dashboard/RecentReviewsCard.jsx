import { StarRating } from "@/components/common";
import { STATUS_MAP } from "@/utils/constants/dashboard";
import { formatReviewDate } from "@/utils/helpers/dashboard";
import {
  Badge,
  BlockStack,
  Box,
  Button,
  Card,
  Divider,
  EmptyState,
  InlineStack,
  Text,
} from "@shopify/polaris";
import PropTypes from "prop-types";

const AVATAR_COLORS = [
  { bg: "#e0e7ff", color: "#4338ca" },
  { bg: "#d1fae5", color: "#065f46" },
  { bg: "#fce7f3", color: "#9d174d" },
  { bg: "#fef3c7", color: "#92400e" },
  { bg: "#ede9fe", color: "#5b21b6" },
  { bg: "#fee2e2", color: "#991b1b" },
];

function getAvatarStyle(name) {
  const idx = (name?.charCodeAt(0) || 0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx];
}

function ReviewCard({ review, onOpen, starColor }) {
  const status = STATUS_MAP[review.status] || { tone: "default", label: review.status };
  const date = formatReviewDate(review.createdAt);
  const commentPreview = review.comment
    ? review.comment.length > 90
      ? `${review.comment.slice(0, 90)}…`
      : review.comment
    : null;
  const initial = (review.name || "A")[0].toUpperCase();
  const avatarStyle = getAvatarStyle(review.name);

  return (
    <button
      type="button"
      onClick={() => onOpen(review.id)}
      style={{
        display: "block",
        width: "100%",
        padding: "14px 16px",
        background: "none",
        border: "none",
        borderLeft: "3px solid transparent",
        cursor: "pointer",
        textAlign: "left",
        transition: "background 0.15s ease, border-color 0.15s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--p-color-bg-surface-hover)";
        e.currentTarget.style.borderLeftColor = "var(--p-color-border-magic)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "none";
        e.currentTarget.style.borderLeftColor = "transparent";
      }}
    >
      <InlineStack align="space-between" blockAlign="start" gap="300" wrap={false}>
        <InlineStack gap="300" blockAlign="start" wrap={false}>
          {/* Avatar */}
          <div style={{
            width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
            background: avatarStyle.bg, color: avatarStyle.color,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14, fontWeight: 700, letterSpacing: "0.01em",
          }}>
            {initial}
          </div>

          {/* Content */}
          <BlockStack gap="100">
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "nowrap" }}>
              <Text variant="bodySm" fontWeight="semibold">{review.name || "Anonymous"}</Text>
              <StarRating rating={review.rating || 0} size="small" color={starColor} />
              {review.isVerifiedBuyer && <Badge tone="success" size="small">Verified</Badge>}
            </div>
            {commentPreview && (
              <Text variant="bodySm" tone="subdued">{commentPreview}</Text>
            )}
            {review.productTitle && (
              <div style={{
                alignSelf: "flex-start",
                padding: "1px 8px",
                borderRadius: 10,
                background: "var(--p-color-bg-fill-tertiary)",
                fontSize: 11,
                color: "var(--p-color-text-subdued)",
                fontWeight: 500,
                maxWidth: 260,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}>
                {review.productTitle}
              </div>
            )}
          </BlockStack>
        </InlineStack>

        <BlockStack gap="100" inlineAlign="end">
          <Badge tone={status.tone}>{status.label}</Badge>
          <Text variant="bodySm" tone="subdued">{date}</Text>
        </BlockStack>
      </InlineStack>
    </button>
  );
}

ReviewCard.propTypes = {
  review: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string,
    rating: PropTypes.number,
    comment: PropTypes.string,
    status: PropTypes.string,
    productTitle: PropTypes.string,
    isVerifiedBuyer: PropTypes.bool,
    createdAt: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
  }).isRequired,
  onOpen: PropTypes.func.isRequired,
  starColor: PropTypes.string,
};

export default function RecentReviewsCard({
  recentReviews,
  onViewAll,
  viewAllLoading,
  onOpenReview,
  onInstallWidgets,
  installWidgetsLoading,
  starColor,
}) {
  return (
    <Card padding="0">
      <Box paddingBlockStart="300" paddingBlockEnd="200" paddingInline="400">
        <InlineStack align="space-between" blockAlign="center">
          <Text variant="headingMd" fontWeight="semibold">Recent Reviews</Text>
          <Button variant="secondary" onClick={onViewAll} loading={viewAllLoading}>
            View all
          </Button>
        </InlineStack>
      </Box>
      <Divider />
      {recentReviews.length === 0 ? (
        <Box padding="500">
          <EmptyState
            heading="No reviews yet"
            image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
            action={{
              content: "Install Widgets",
              onAction: onInstallWidgets,
              loading: installWidgetsLoading,
            }}
          >
            <Text>Once customers submit reviews, they&apos;ll appear here.</Text>
          </EmptyState>
        </Box>
      ) : (
        <BlockStack gap="0">
          {recentReviews.map((review, i) => (
            <Box key={review.id}>
              {i > 0 && <Divider />}
              <ReviewCard review={review} onOpen={onOpenReview} starColor={starColor} />
            </Box>
          ))}
        </BlockStack>
      )}
    </Card>
  );
}

RecentReviewsCard.propTypes = {
  recentReviews: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string,
    rating: PropTypes.number,
    comment: PropTypes.string,
    status: PropTypes.string,
    productTitle: PropTypes.string,
    isVerifiedBuyer: PropTypes.bool,
    createdAt: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
  })).isRequired,
  onViewAll: PropTypes.func.isRequired,
  viewAllLoading: PropTypes.bool,
  onOpenReview: PropTypes.func.isRequired,
  onInstallWidgets: PropTypes.func.isRequired,
  installWidgetsLoading: PropTypes.bool,
  starColor: PropTypes.string,
};
