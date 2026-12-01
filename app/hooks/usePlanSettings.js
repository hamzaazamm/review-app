import { BILLING_INTENTS } from "@/utils/constants/billing";
import { useCallback, useState } from "react";
import { useFetcher } from "react-router";

export function usePlanSettings({ cancelled, justSubscribed, upgrade, managePlanUrl }) {
  const fetcher = useFetcher();

  const [billingCycle, setBillingCycle] = useState("monthly");
  const [managePlanLoading, setManagePlanLoading] = useState(false);
  const [cancelConfirmOpen, setCancelConfirmOpen] = useState(false);
  const [showCancelledBanner, setShowCancelledBanner] = useState(cancelled);
  const [showProBanner, setShowProBanner] = useState(justSubscribed);
  const [showPitchBanner, setShowPitchBanner] = useState(true);
  const [showUpgradeBanner, setShowUpgradeBanner] = useState(upgrade);

  const cancelError = fetcher.data?.error ?? null;
  const cancelling = fetcher.state === "submitting";

  const handleManagePlan = useCallback(() => {
    setManagePlanLoading(true);
    window.top.location.href = managePlanUrl;
  }, [managePlanUrl]);

  const openCancelConfirm = useCallback(() => setCancelConfirmOpen(true), []);
  const closeCancelConfirm = useCallback(() => setCancelConfirmOpen(false), []);

  const handleCancelConfirm = useCallback(() => {
    setCancelConfirmOpen(false);
    const fd = new FormData();
    fd.append("intent", BILLING_INTENTS.CANCEL_SUBSCRIPTION);
    fetcher.submit(fd, { method: "POST" });
  }, [fetcher]);

  return {
    billingCycle,
    setBillingCycle,
    managePlanLoading,
    cancelConfirmOpen,
    cancelError,
    cancelling,
    showCancelledBanner,
    showProBanner,
    showPitchBanner,
    showUpgradeBanner,
    handleManagePlan,
    openCancelConfirm,
    closeCancelConfirm,
    handleCancelConfirm,
    setShowCancelledBanner,
    setShowProBanner,
    setShowPitchBanner,
    setShowUpgradeBanner,
  };
}
