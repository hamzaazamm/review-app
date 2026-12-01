# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start local dev (tunneled via Shopify CLI)
npm run build        # Production build
npm run lint         # ESLint (0 errors is the bar; 2 hook warnings in useWidgetEditor.js are intentional)
npm run setup        # prisma generate + prisma migrate deploy (run on first install / after schema changes)
npm run deploy       # Deploy Shopify extensions (theme app extension)
npx prisma studio    # Browse DB locally
```

No test suite exists — lint is the only automated check.

## Architecture

**Stack:** Shopify Remix app using React Router 7, Polaris 13.x, Prisma + PostgreSQL, App Bridge.

**Entry points:**
- `app/shopify.server.js` — Shopify auth/session config
- `app/routes/app.jsx` — root layout loader; runs on every app route
- `app/routes/proxy.spark-reviews-widget.jsx` — public storefront proxy (unauthenticated)

**Path alias:** `@/` maps to `app/` (configured in vite).

## Critical: Root Loader Data Shape

`useRouteLoaderData("routes/app")` returns:
```js
{ apiKey, devPlanOverride, shop: { shopDomain, planName, billingId } }
```

`planName` is nested inside `shop` — never at the root level. Getting this wrong causes silent `undefined` and greyed-out gated UI.

## Billing & Plan Gates

Two plans: `PLAN_KEYS.STARTER = "starter"`, `PLAN_KEYS.PRO = "pro"`. All constants in `app/utils/constants/plans.js`.

**Server-side gate (loaders/actions):** `requirePlan(shop, PLAN_KEYS.PRO)` from `app/utils/server/billing-gate.js` — throws a redirect to `/app/plans?upgrade=1`.

**Client-side check:** `isPlanAtLeast(shop?.planName, PLAN_KEYS.PRO)` — read `shop` from `useRouteLoaderData("routes/app")`.

**Dev override:** Set `VITE_DEV_PLAN_OVERRIDE=pro` in `.env` to skip billing in local dev.

**Production billing:** `billingService.checkAndSyncPlan()` in `app/services/billing.service.js` always calls `billing.check({ isTest: false })`. Normalizes Shopify plan names (including `"Test plan"` and `"shopify-test"` handle) via `normalizeManagedPlan()`.

## Shopify Redirect vs React Router Redirect

In loaders, **always use `shopifyRedirect` from `authenticate.admin(request)`**, not `redirect` from `react-router`. React Router's redirect loses the embedded App Bridge session token in Shopify's iframe.

```js
const { session, redirect: shopifyRedirect } = await authenticate.admin(request);
// ...
return shopifyRedirect(APP_PATHS.plans); // correct
```

The root loader (`app.jsx`) enforces this pattern for the billing wall and `plan_handle` redirect.

## App Config Constants

All app-level strings come from env-backed constants in `app/utils/constants/app.js`:
- `APP_NAME`, `APP_HANDLE`, `SUPPORT_EMAIL`
- `BILLING_PLAN_HANDLES.STARTER / PRO` — Shopify billing handle strings

Never hardcode app name, handle, billing names, or support email anywhere else.

All route paths centralized in `app/utils/constants/paths.js` (`APP_PATHS`, `PUBLIC_PATHS`).

## Theme Extension

Located in `extensions/widgets/`. 5 blocks, all CSS/JS in `assets/` — no inline `<style>` or `<script>` in `.liquid` files (Shopify's 100KB Liquid limit).

**JS pattern:** IIFE per block with `initBlock(root)`. All behavior config read from `root.dataset.*` attrs. Only `window.SparkReviews` is global.

**CSS pattern:** Liquid writes CSS custom props as inline `style="--var: {{ value }}"` on the wrapper div; asset CSS reads them via `var(--var)`.

## Data Layer

Repositories in `app/repositories/` own all DB access (Prisma), always scoped by `shopDomain`. Services in `app/services/` contain business logic and call repositories. Routes call services/repositories — never query Prisma directly from routes.

Key DB models: `Shop` (settings + billing), `Review`, `ProductSettings`, `EmailQueue`, `ReviewRequest`, `Coupon`, `WidgetSettings`.

## Route Loading UX

The root `App` component shows `RouteLoadingSkeleton` during navigation via `pendingPath` state. Navigation within `/app/settings/**` suppresses the skeleton (settings-to-settings transitions are fast).
