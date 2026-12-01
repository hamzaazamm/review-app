import { RouteLoadingSkeleton } from "@/components/skeletons/RouteLoadingSkeleton";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { startEmailQueueScheduler } from "@/services/email-queue-scheduler.service";
import { emailService } from "@/services/email.service";
import { authenticate } from "@/shopify.server";
import { APP_NAV_LINKS, APP_PATHS } from "@/utils/constants/paths";
import { getEffectivePlan } from "@/utils/server/billing-gate";
import { NavMenu } from "@shopify/app-bridge-react";
import { AppProvider as PolarisAppProvider } from "@shopify/polaris";
import polarisStyles from "@shopify/polaris/build/esm/styles.css?url";
import enTranslations from "@shopify/polaris/locales/en.json";
import { AppProvider } from "@shopify/shopify-app-react-router/react";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { useEffect, useState } from "react";
import { Outlet, useLoaderData, useLocation, useNavigate, useNavigation, useRouteError } from "react-router";

export const links = () => [{ rel: "stylesheet", href: polarisStyles }];

export const loader = async ({ request }) => {
  const { session, redirect: shopifyRedirect } = await authenticate.admin(request);

  const url = new URL(request.url);
  const planHandle = url.searchParams.get("plan_handle");

  if (planHandle && !url.pathname.startsWith(APP_PATHS.plans)) {
    return shopifyRedirect(`${APP_PATHS.plans}?plan_handle=${planHandle}`);
  }

  const shop = await shopSettingsRepository.getByShop(session.shop);

  // Fire-and-forget: process any due email queue rows for this shop
  emailService.processDueEmails(session.shop).catch(() => {});
  startEmailQueueScheduler();

  const effectivePlan = getEffectivePlan(shop);

  // Require an active subscription for all app routes except /app/plans
  if (!effectivePlan && !url.pathname.startsWith(APP_PATHS.plans)) {
    return shopifyRedirect(APP_PATHS.plans);
  }

  return {
    apiKey: process.env.SHOPIFY_API_KEY || "",
    devPlanOverride: !import.meta.env.PROD ? (import.meta.env.VITE_DEV_PLAN_OVERRIDE || null) : null,
    shop: shop
      ? { shopDomain: shop.shopDomain, planName: effectivePlan, billingId: shop.billingId }
      : { shopDomain: session.shop, planName: effectivePlan, billingId: null },
  };
};

export default function App() {
  const { apiKey } = useLoaderData();
  const location = useLocation();
  const navigate = useNavigate();
  const navigation = useNavigation();
  const [pendingPath, setPendingPath] = useState(null);

  const isSettingsToSettings =
    location.pathname.startsWith("/app/settings") &&
    pendingPath?.startsWith("/app/settings");

  const showRouteSkeleton = pendingPath && !isSettingsToSettings;

  useEffect(() => {
    if (!pendingPath) return;

    if (navigation.state === "idle") {
      setPendingPath(null);
    }
  }, [location.pathname, navigation.state, pendingPath]);

  const handleNavClick = (event, path) => {
    event.preventDefault();

    if (path === location.pathname) return;

    setPendingPath(path);
    navigate(path);
  };

  return (
    <AppProvider embedded apiKey={apiKey}>
      <PolarisAppProvider i18n={enTranslations}>
        <NavMenu>
          {APP_NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => handleNavClick(event, link.href)}
              {...(i === 0 ? { rel: "home" } : {})}
            >
              {link.label}
            </a>
          ))}
        </NavMenu>

        {showRouteSkeleton && (
          <div style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            backgroundColor: "var(--p-color-bg-surface)",
            overflowY: "auto",
          }}>
            <RouteLoadingSkeleton />
          </div>
        )}
        <Outlet />
      </PolarisAppProvider>
    </AppProvider>
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
