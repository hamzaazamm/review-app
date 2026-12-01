import { ConfirmModal } from "@/components/modals/ConfirmModal";
import DangerRow from "@/components/settings/general/DangerRow";
import { BlockStack, Box, Divider, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import { useState } from "react";

export default function DangerZoneCard({
  reviewCount,
  requestCount,
  onDeleteAllReviews,
  deletingReviews,
  onDeleteAllRequests,
  deletingRequests,
  onResetBranding,
  resettingBranding,
}) {
  const [confirmReviews, setConfirmReviews] = useState(false);
  const [confirmRequests, setConfirmRequests] = useState(false);
  const [confirmBranding, setConfirmBranding] = useState(false);

  const reviewLabel = reviewCount === 1 ? "review" : "reviews";
  const requestLabel = requestCount === 1 ? "request" : "requests";

  return (
    <>
      <div style={{
        background: "var(--p-color-bg-surface)",
        border: "1px solid var(--p-color-border-subdued)",
        borderLeft: "3px solid var(--p-color-border-critical)",
        borderRadius: "0 var(--p-border-radius-300) var(--p-border-radius-300) 0",
        overflow: "hidden",
      }}>
        <Box padding="400" background="bg-surface-secondary">
          <BlockStack gap="050">
            <Text variant="headingMd" fontWeight="semibold">Danger zone</Text>
            <Text variant="bodySm" tone="critical">
              These actions are permanent and cannot be undone.
            </Text>
          </BlockStack>
        </Box>
        <Divider />
        <DangerRow
          label="Delete all reviews"
          description={`Permanently remove ${reviewCount > 0 ? `all ${reviewCount} ` : ""}${reviewLabel} from this store.`}
          buttonLabel="Delete all reviews"
          onClick={() => setConfirmReviews(true)}
          loading={deletingReviews}
          disabled={reviewCount === 0}
        />
        <Divider />
        <DangerRow
          label="Delete all review requests"
          description={`Permanently delete ${requestCount > 0 ? `all ${requestCount} ` : ""}${requestLabel} and clear the email queue.`}
          buttonLabel="Delete all requests"
          onClick={() => setConfirmRequests(true)}
          loading={deletingRequests}
          disabled={requestCount === 0}
        />
        <Divider />
        <DangerRow
          label="Reset branding to defaults"
          description="Restore all widget colors and border styles to their original default values."
          buttonLabel="Reset branding"
          onClick={() => setConfirmBranding(true)}
          loading={resettingBranding}
        />
      </div>

      <ConfirmModal
        open={confirmReviews}
        title="Delete all reviews?"
        message={`This will permanently delete ${reviewCount} ${reviewLabel} from your store. This action cannot be undone.`}
        onConfirm={() => { setConfirmReviews(false); onDeleteAllReviews(); }}
        onClose={() => setConfirmReviews(false)}
        destructive
      />
      <ConfirmModal
        open={confirmRequests}
        title="Delete all review requests?"
        message={`This will permanently delete ${requestCount} ${requestLabel} and clear all pending emails. This action cannot be undone.`}
        onConfirm={() => { setConfirmRequests(false); onDeleteAllRequests(); }}
        onClose={() => setConfirmRequests(false)}
        destructive
      />
      <ConfirmModal
        open={confirmBranding}
        title="Reset branding to defaults?"
        message="All widget colors, star color, and border styles will be reset. This cannot be undone."
        onConfirm={() => { setConfirmBranding(false); onResetBranding(); }}
        onClose={() => setConfirmBranding(false)}
        destructive
      />
    </>
  );
}

DangerZoneCard.propTypes = {
  reviewCount: PropTypes.number.isRequired,
  requestCount: PropTypes.number.isRequired,
  onDeleteAllReviews: PropTypes.func.isRequired,
  deletingReviews: PropTypes.bool,
  onDeleteAllRequests: PropTypes.func.isRequired,
  deletingRequests: PropTypes.bool,
  onResetBranding: PropTypes.func.isRequired,
  resettingBranding: PropTypes.bool,
};
