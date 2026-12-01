import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate, useNavigation } from "react-router";
import SettingsSidebar from "@/components/settings/layout/SettingsSidebar";
import { SettingsLoadingBar } from "@/components/skeletons/SettingsLoadingBar";
import { APP_PATHS } from "@/utils/constants/paths";

export default function SettingsLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const navigation = useNavigation();
  const [pendingSettingsPath, setPendingSettingsPath] = useState(null);

  const isFullPageRoute = location.pathname.startsWith(APP_PATHS.settingsWidgets);

  useEffect(() => {
    if (!pendingSettingsPath) return;

    if (location.pathname === pendingSettingsPath && navigation.state === "idle") {
      setPendingSettingsPath(null);
    }
  }, [location.pathname, navigation.state, pendingSettingsPath]);

  const handleSettingsNavigate = (path) => {
    if (path === location.pathname) return;

    setPendingSettingsPath(path);
    navigate(path);
  };

  const isLoadingSettings =
    Boolean(pendingSettingsPath) ||
    (navigation.state === "loading" &&
      navigation.location?.pathname?.startsWith("/app/settings"));

  if (isFullPageRoute) {
    return <Outlet />;
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <SettingsSidebar currentPath={location.pathname} onNavigate={handleSettingsNavigate} />
      <div style={{ flex: 1, overflow: "auto", position: "relative" }}>
        {isLoadingSettings && <SettingsLoadingBar />}
        <Outlet />
      </div>
    </div>
  );
}
