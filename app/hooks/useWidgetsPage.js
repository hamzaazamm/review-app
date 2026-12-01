import { usePersistedBanner } from "@/hooks/usePersistedBanner";
import { APP_PATHS } from "@/utils/constants/paths";
import { useAppBridge } from "@shopify/app-bridge-react";
import { useCallback, useEffect, useRef } from "react";
import { useLoaderData, useNavigate, useNavigation, useRevalidator } from "react-router";

export function useWidgetsPage() {
  const loaderData = useLoaderData();
  const shopify = useAppBridge();
  const navigate = useNavigate();
  const { revalidate, state: revalidateState } = useRevalidator();
  const navigation = useNavigation();
  const [bannerDismissed, setBannerDismissed] = usePersistedBanner("spark_banner_widgets", false);
  const prevRevalidateState = useRef(revalidateState);

  const { error, themes, selectedTheme, embedEnabled, embedDeepLink, widgets } = loaderData;

  const isThemeSwitching =
    navigation.state === "loading" &&
    navigation.location?.pathname === APP_PATHS.settingsWidgets;
  const isLoading = revalidateState === "loading" || isThemeSwitching;

  const embedWidget = widgets?.find((w) => w.type === "embed");
  const blockWidgets = widgets?.filter((w) => w.type === "block") ?? [];
  const showBanner = !embedEnabled && !bannerDismissed;
  const themeName = selectedTheme?.name ?? "";

  useEffect(() => {
    if (prevRevalidateState.current === "loading" && revalidateState === "idle") {
      shopify.toast.show("Widget status refreshed.");
    }
    prevRevalidateState.current = revalidateState;
  }, [revalidateState, shopify]);

  const handleBack = useCallback(() => navigate(APP_PATHS.settings), [navigate]);
  const handleRefresh = useCallback(() => revalidate(), [revalidate]);
  const handleThemeSelect = useCallback(
    (id) => navigate(`?themeId=${encodeURIComponent(id)}`),
    [navigate],
  );
  const onDismissBanner = useCallback(() => setBannerDismissed(true), [setBannerDismissed]);

  return {
    error,
    themes,
    selectedTheme,
    embedEnabled,
    embedDeepLink,
    isLoading,
    embedWidget,
    blockWidgets,
    showBanner,
    themeName,
    handleBack,
    handleRefresh,
    handleThemeSelect,
    onDismissBanner,
  };
}
