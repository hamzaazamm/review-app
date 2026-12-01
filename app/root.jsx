import CrispChat from "@/components/common/CrispChat";
import polarisStyles from "@shopify/polaris/build/esm/styles.css?url";
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useRouteError, useLoaderData } from "react-router";

export const links = () => [{ rel: "stylesheet", href: polarisStyles }];

export const loader = () => {
  return {
    crispWebsiteId:
      process.env.CRISP_WEBSITE_ID ||
      process.env.VITE_CRISP_WEBSITE_ID ||
      null,
  };
};


export default function App() {
  const { crispWebsiteId } = useLoaderData();
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="preconnect" href="https://cdn.shopify.com/" />
        <link
          rel="stylesheet"
          href="https://cdn.shopify.com/static/fonts/inter/v4/styles.css"
        />
        <Meta />
        <Links />
      </head>
      <body style={{ margin: 0 }}>
        <Outlet />
        <CrispChat websiteId={crispWebsiteId} />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  const is404 = isRouteErrorResponse(error) && error.status === 404;
  const title = is404 ? "404 — Page not found" : "500 — Something went wrong";
  const message = is404
    ? "The page you're looking for doesn't exist."
    : "An unexpected error occurred. Please try again later.";

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>{title}</title>
        <Meta />
        <Links />
      </head>
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, -apple-system, sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          background: "#f6f6f7",
          color: "#1a1a2e",
        }}
      >
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <p style={{ fontSize: "4rem", fontWeight: 800, margin: "0 0 0.5rem" }}>
            {is404 ? "404" : "500"}
          </p>
          <p style={{ fontSize: "1.25rem", color: "#6b7280", margin: 0 }}>{message}</p>
        </div>
        <Scripts />
      </body>
    </html>
  );
}
