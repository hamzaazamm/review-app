import { useImageWithFallback } from "@/hooks/useImageWithFallback";
import {
  EMPTY_STATE_IMAGE,
  EMPTY_STATE_IMAGE_FALLBACK,
} from "@/utils/constants/emails";
import { EmptySearchResult, EmptyState } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function RequestHistoryEmptyState({
  hasActiveFilters,
  autoSendEnabled,
  onSetupScheduling,
  onViewEmailSettings,
}) {
  const image = useImageWithFallback(EMPTY_STATE_IMAGE, EMPTY_STATE_IMAGE_FALLBACK);

  if (hasActiveFilters) {
    return (
      <EmptySearchResult
        title="No requests found"
        description="Try adjusting your search or filters."
        withIllustration
      />
    );
  }

  if (autoSendEnabled) {
    return (
      <EmptyState
        heading="Waiting for your first order"
        image={image}
        action={{ content: "View email settings", onAction: onViewEmailSettings }}
      >
        <p>
          Email scheduling is active. Review requests will appear here automatically
          when orders are fulfilled.
        </p>
      </EmptyState>
    );
  }

  return (
    <EmptyState
      heading="No review requests yet"
      image={image}
      action={{ content: "Set up email scheduling", onAction: onSetupScheduling }}
    >
      <p>
        Review requests are created automatically when orders are fulfilled and
        your email workflow is active.
      </p>
    </EmptyState>
  );
}

RequestHistoryEmptyState.propTypes = {
  hasActiveFilters: PropTypes.bool.isRequired,
  autoSendEnabled: PropTypes.bool.isRequired,
  onSetupScheduling: PropTypes.func.isRequired,
  onViewEmailSettings: PropTypes.func.isRequired,
};
