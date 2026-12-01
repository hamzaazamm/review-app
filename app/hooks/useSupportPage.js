import { SUPPORT_EMAIL } from "@/utils/constants/app";
import { PLAN_KEYS, isPlanAtLeast } from "@/utils/constants/plans";
import { usePersistedBanner } from "@/hooks/usePersistedBanner";
import { copyToClipboard } from "@/utils/helpers/clipboard";
import { useState } from "react";
import { useRouteLoaderData } from "react-router";

export function useSupportPage() {
  const { shop } = useRouteLoaderData("routes/app");
  const planName = shop?.planName ?? null;
  const isStarter = !isPlanAtLeast(planName, PLAN_KEYS.PRO);
  const [bannerDismissed, setBannerDismissed] = usePersistedBanner("spark_banner_support", false);
  const [openFaq, setOpenFaq] = useState(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const onDismissBanner = () => setBannerDismissed(true);

  const onToggleFaq = (i) => setOpenFaq((prev) => (prev === i ? null : i));

  const onCopyEmail = () =>
    copyToClipboard(SUPPORT_EMAIL, () => {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    });

  return {
    isFreePlan: isStarter,
    bannerDismissed,
    onDismissBanner,
    openFaq,
    onToggleFaq,
    emailCopied,
    onCopyEmail,
  };
}
