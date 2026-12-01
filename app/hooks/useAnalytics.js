import { APP_PATHS } from "@/utils/constants/paths";
import {
  buildAnalyticsPathForDatePreset,
  buildAnalyticsPeriodParams,
  buildAnalyticsReviewsPath,
} from "@/utils/helpers/analytics";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useNavigation } from "react-router";

export function useAnalytics(filters) {
  const navigate = useNavigate();
  const navigation = useNavigation();
  const [dismissed, setDismissed] = useState(false);
  const [drilldownKey, setDrilldownKey] = useState(null);

  const isAnalyticsLoading =
    navigation.state === "loading" &&
    navigation.location?.pathname === APP_PATHS.analytics;

  const isReviewsLoading =
    navigation.state === "loading" &&
    navigation.location?.pathname === APP_PATHS.reviews;

  useEffect(() => {
    if (navigation.state === "idle") setDrilldownKey(null);
  }, [navigation.state]);

  const periodParams = useMemo(
    () => buildAnalyticsPeriodParams(filters.datePreset),
    [filters.datePreset],
  );

  const navigateToReviews = useCallback(
    (params, key) => {
      setDrilldownKey(key);
      navigate(buildAnalyticsReviewsPath(params, periodParams));
    },
    [navigate, periodParams],
  );

  const handleDatePresetChange = useCallback(
    (value) => navigate(buildAnalyticsPathForDatePreset(value)),
    [navigate],
  );

  const handleKpiDrillDown = useCallback(
    (key) => {
      if (key === "published" || key === "pending") {
        navigateToReviews({ status: key }, key);
        return;
      }
      navigateToReviews({}, key);
    },
    [navigateToReviews],
  );

  const loadingKey = isReviewsLoading ? drilldownKey : null;

  return {
    dismissed,
    setDismissed,
    isAnalyticsLoading,
    loadingKey,
    navigateToReviews,
    handleDatePresetChange,
    handleKpiDrillDown,
  };
}
