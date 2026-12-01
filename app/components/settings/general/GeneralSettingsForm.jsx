import AppSettingsCard from "@/components/settings/general/AppSettingsCard";
import DangerZoneCard from "@/components/settings/general/DangerZoneCard";
import DataManagementCard from "@/components/settings/general/DataManagementCard";
import { Banner, BlockStack } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function GeneralSettingsForm({
  form,
  onChange,
  saving,
  reviewCount,
  requestCount,
  deleteReviewsSuccess,
  deleteRequestsSuccess,
  resetBrandingSuccess,
  onDeleteAllReviews,
  deletingReviews,
  onDeleteAllRequests,
  deletingRequests,
  onResetBranding,
  resettingBranding,
  onExport,
  exporting,
}) {
  return (
    <BlockStack gap="400">
      {deleteReviewsSuccess && (
        <Banner tone="success" title="All reviews deleted">
          All reviews have been permanently removed from your store.
        </Banner>
      )}
      {deleteRequestsSuccess && (
        <Banner tone="success" title="All review requests deleted">
          All review requests and queued emails have been cleared.
        </Banner>
      )}
      {resetBrandingSuccess && (
        <Banner tone="success" title="Branding reset">
          Widget branding has been restored to defaults.
        </Banner>
      )}
      <AppSettingsCard form={form} onChange={onChange} saving={saving} />
      <DataManagementCard reviewCount={reviewCount} onExport={onExport} exporting={exporting} />
      <DangerZoneCard
        reviewCount={reviewCount}
        requestCount={requestCount}
        onDeleteAllReviews={onDeleteAllReviews}
        deletingReviews={deletingReviews}
        onDeleteAllRequests={onDeleteAllRequests}
        deletingRequests={deletingRequests}
        onResetBranding={onResetBranding}
        resettingBranding={resettingBranding}
      />
    </BlockStack>
  );
}

GeneralSettingsForm.propTypes = {
  form: PropTypes.shape({
    reviewsEnabled: PropTypes.bool.isRequired,
    allowDuplicateReviews: PropTypes.bool.isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  saving: PropTypes.bool,
  reviewCount: PropTypes.number.isRequired,
  requestCount: PropTypes.number.isRequired,
  deleteReviewsSuccess: PropTypes.bool,
  deleteRequestsSuccess: PropTypes.bool,
  resetBrandingSuccess: PropTypes.bool,
  onDeleteAllReviews: PropTypes.func.isRequired,
  deletingReviews: PropTypes.bool,
  onDeleteAllRequests: PropTypes.func.isRequired,
  deletingRequests: PropTypes.bool,
  onResetBranding: PropTypes.func.isRequired,
  resettingBranding: PropTypes.bool,
  onExport: PropTypes.func.isRequired,
  exporting: PropTypes.bool,
};
