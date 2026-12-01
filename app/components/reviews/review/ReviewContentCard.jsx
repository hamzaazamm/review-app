import { StarRating } from "@/components/common";
import { RATING_OPTIONS } from "@/utils/constants/reviews";
import { formatFullDate } from "@/utils/helpers/dashboard";
import {
  Badge,
  BlockStack,
  Box,
  Button,
  Card,
  Divider,
  InlineStack,
  Link,
  Modal,
  Select,
  Text,
  TextField,
  Tooltip,
} from "@shopify/polaris";
import { EditIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import { useMemo, useState } from "react";

function safeExternalUrl(url) {
  if (!/^https?:\/\//i.test(url || "")) return "";
  try {
    const parsed = new URL(url, "https://example.com");
    return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : "";
  } catch {
    return "";
  }
}

export function ReviewContentCard({
  review,
  status,
  canEdit,
  isEditing,
  editForm,
  isDirtyEdit,
  isEditFormValid,
  onEditStart,
  onEditCancel,
  onEditChange,
  onEditSave,
  editLoading,
  starColor,
  onUpgrade,
}) {
  const [previewImage, setPreviewImage] = useState(null);
  const videoUrl = useMemo(() => review.url ? safeExternalUrl(review.url) : "", [review.url]);
  const submittedDate = review.createdAt ? formatFullDate(review.createdAt) : "-";
  const sourceLabel = review.importedFrom || review.source || "organic";

  const editButton = (
    <Button
      size="slim"
      icon={EditIcon}
      onClick={onEditStart}
      disabled={!canEdit}
      accessibilityLabel="Edit review"
    >
      Edit
    </Button>
  );

  const editAction = canEdit ? editButton : (
    <BlockStack gap="100" inlineAlign="end">
      <InlineStack gap="200" blockAlign="center">
        <Tooltip content="Available on Spark Pro">
          <span>{editButton}</span>
        </Tooltip>
        <Button size="slim" variant="plain" onClick={onUpgrade}>
          Upgrade
        </Button>
      </InlineStack>
      <Text variant="bodySm" tone="subdued">
        Available on Spark Pro.
      </Text>
    </BlockStack>
  );

  return (
    <>
      <Card padding="0">
        <BlockStack gap="200">
          <Box paddingBlockStart="400" paddingInline="400">
            <Text variant="headingMd" fontWeight="semibold">
              Review
            </Text>
          </Box>
          <Divider />
          <Box padding="400">
            <BlockStack gap="500">
              <InlineStack align="space-between" blockAlign="start" gap="300" wrap>
                <BlockStack gap="200">
                  <InlineStack gap="200" blockAlign="center" wrap align="start">
                    <StarRating rating={review.rating || 0} size="large" color={starColor} />
                    <Badge tone={status.tone}>{status.label}</Badge>
                    {review.isVerifiedBuyer && <Badge tone="success">Verified Buyer</Badge>}
                    <Badge tone="attention">{sourceLabel}</Badge>
                  </InlineStack>

                  <Text tone="subdued" variant="bodySm">
                    By {review.name || "Anonymous"} on {submittedDate}
                    {review.productTitle ? ` for ${review.productTitle}` : ""}
                  </Text>
                </BlockStack>
                {!isEditing && editAction}
              </InlineStack>

              {isEditing ? (
                <BlockStack gap="300">
                  <Select
                    label="Rating"
                    options={RATING_OPTIONS}
                    value={String(editForm.rating)}
                    onChange={(v) => onEditChange("rating", Number(v))}
                    disabled={editLoading}
                  />
                  <TextField
                    label="Reviewer name"
                    value={editForm.name}
                    onChange={(v) => onEditChange("name", v)}
                    autoComplete="off"
                    disabled={editLoading}
                  />
                  <TextField
                    label="Title"
                    value={editForm.title}
                    onChange={(v) => onEditChange("title", v)}
                    placeholder="Optional"
                    autoComplete="off"
                    disabled={editLoading}
                  />
                  <TextField
                    label="Comment"
                    value={editForm.comment}
                    onChange={(v) => onEditChange("comment", v)}
                    multiline={4}
                    autoComplete="off"
                    disabled={editLoading}
                  />
                  <InlineStack align="end" gap="200">
                    <Button onClick={onEditCancel} disabled={editLoading}>Cancel</Button>
                    <Button
                      variant="primary"
                      onClick={onEditSave}
                      loading={editLoading}
                      disabled={!isDirtyEdit || !isEditFormValid}
                    >
                      Save
                    </Button>
                  </InlineStack>
                </BlockStack>
              ) : (
                <BlockStack gap="400">
                  <BlockStack gap="200">
                    {review.title && (
                      <Text variant="headingMd" fontWeight="semibold">
                        {review.title}
                      </Text>
                    )}
                    <Text tone="subdued">{review.comment || "No comment."}</Text>
                  </BlockStack>
                  {videoUrl && (
                    <BlockStack gap="100">
                      <Text variant="bodySm" fontWeight="semibold">
                        Video
                      </Text>
                      <Link url={videoUrl} target="_blank">
                        Watch video
                      </Link>
                    </BlockStack>
                  )}
                  {review.mediaUrls?.length > 0 && (
                    <BlockStack gap="200">
                      <Text variant="bodySm" fontWeight="semibold">
                        Photos
                      </Text>
                      <InlineStack gap="300" wrap>
                        {review.mediaUrls.map((url, i) => (
                          <button
                            key={url}
                            type="button"
                            onClick={() => setPreviewImage(url)}
                            style={{ border: 0, padding: 0, background: "transparent", cursor: "pointer" }}
                            aria-label={`Preview review media ${i + 1}`}
                          >
                            <img
                              src={url}
                              alt={`Review media ${i + 1}`}
                              style={{ width: 128, height: 128, objectFit: "cover", borderRadius: 12, display: "block" }}
                            />
                          </button>
                        ))}
                      </InlineStack>
                    </BlockStack>
                  )}
                  {!videoUrl && !review.mediaUrls?.length && (
                    <Box paddingBlockStart="100">
                      <Text tone="subdued" variant="bodySm">No photos or video attached.</Text>
                    </Box>
                  )}
                </BlockStack>
              )}
            </BlockStack>
          </Box>
        </BlockStack>
      </Card>
      <Modal open={!!previewImage} onClose={() => setPreviewImage(null)} title="Review photo">
        <Modal.Section>
          {previewImage && (
            <img
              src={previewImage}
              alt="Review media preview"
              style={{ width: "100%", maxHeight: "70vh", objectFit: "contain", borderRadius: 12 }}
            />
          )}
        </Modal.Section>
      </Modal>
    </>
  );
}

ReviewContentCard.propTypes = {
  review: PropTypes.shape({
    rating: PropTypes.number,
    isVerifiedBuyer: PropTypes.bool,
    title: PropTypes.string,
    comment: PropTypes.string,
    name: PropTypes.string,
    productTitle: PropTypes.string,
    source: PropTypes.string,
    importedFrom: PropTypes.string,
    url: PropTypes.string,
    createdAt: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
    mediaUrls: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  status: PropTypes.shape({
    tone: PropTypes.string,
    label: PropTypes.string,
  }).isRequired,
  canEdit: PropTypes.bool,
  isEditing: PropTypes.bool.isRequired,
  editForm: PropTypes.shape({
    rating: PropTypes.number,
    name: PropTypes.string,
    title: PropTypes.string,
    comment: PropTypes.string,
  }).isRequired,
  isDirtyEdit: PropTypes.bool.isRequired,
  isEditFormValid: PropTypes.bool.isRequired,
  onEditStart: PropTypes.func.isRequired,
  onEditCancel: PropTypes.func.isRequired,
  onEditChange: PropTypes.func.isRequired,
  onEditSave: PropTypes.func.isRequired,
  editLoading: PropTypes.bool,
  starColor: PropTypes.string,
  onUpgrade: PropTypes.func.isRequired,
};
