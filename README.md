# Spark Reviews

A production-grade Shopify embedded admin app for merchant review management - similar to Judge.me. Built with React Router 7, Shopify Polaris, Prisma/PostgreSQL, and Shopify Theme App Extensions.

- **App handle:** `spark-reviews`
- **Support:** recoverysupport@swiftnine.com
- **Admin API version:** `2026-07`
- **App Proxy:** `/apps/spark-reviews-widget`

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Router 7 (full-stack, file-based routing) |
| Language | JavaScript |
| UI | Shopify Polaris |
| Database | PostgreSQL + Prisma ORM |
| Session Storage | `@shopify/shopify-app-session-storage-prisma` |
| Email | Nodemailer (merchant-configured SMTP) |
| Storefront | Shopify Theme App Extension (Liquid blocks) |
| Billing | Shopify Managed Pricing |

---

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Shopify CLI](https://shopify.dev/docs/apps/tools/cli/getting-started) (latest)
- PostgreSQL database (local or hosted)
- Shopify Partner account + app created in Partner Dashboard

---

## Setup

### 1. Clone and install

```bash
git clone <repo-url>
cd review-app
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Fill in `.env`:

```env
SHOPIFY_API_KEY=your_api_key
SHOPIFY_API_SECRET=your_api_secret
DATABASE_URL=postgresql://user:password@localhost:5432/review_app
DIRECT_URL=postgresql://user:password@localhost:5432/review_app
SHOPIFY_APP_URL=https://your-tunnel.trycloudflare.com
SCOPES=write_products,read_themes,read_orders,write_discounts,read_files,write_files

# Display variables
VITE_APP_NAME=Spark Reviews
VITE_APP_HANDLE=spark-reviews
VITE_SUPPORT_EMAIL=recoverysupport@swiftnine.com
VITE_BILLING_HANDLE_FREE=spark-free
VITE_BILLING_HANDLE_PRO=spark-pro

# Dev only - force a billing plan without going through Shopify billing
# Valid: free | pro  (ignored when NODE_ENV=production)
DEV_PLAN_OVERRIDE=pro
```

### 3. Initialize database

```bash
npm run setup
```

This generates the Prisma client and runs all migrations.

### 4. Start development

```bash
npm run dev
```

Shopify CLI handles the tunnel, authentication, and environment variables automatically.

---

## Commands

```bash
npm run dev              # Local dev via Shopify CLI
npm run build            # Production build
npm run start            # Start production server
npm run setup            # Generate Prisma client + run migrations
npm run lint             # ESLint with cache
npm run typecheck        # react-router typegen + tsc --noEmit
npm run graphql-codegen  # Regenerate GraphQL types into app/types/
npm run deploy           # Deploy to Shopify via CLI
npm run prisma           # Run Prisma CLI (e.g. npm run prisma -- migrate dev)
npx prettier --write .   # Format all files manually
```

### Database schema changes

```bash
# Edit prisma/schema.prisma then:
npx prisma db push
```

---

## Project Structure

```
app/
  routes/               # React Router v7 file-based routes
  components/
    reviews/            # ModerationActions, reviews-table
    settings/           # layout, moderation, product-management, email, widgets
    dashboard/          # DashboardStatsGrid, RecentReviewsCard, QuickActionsCard, PlanCard
    common/             # InfoRow, StatusToggle, StarRating, EmptyStateCard
    modals/             # ConfirmModal
    banners/            # SuccessBanner, ErrorBanner
  services/             # Business logic (uses repositories for DB access)
  repositories/         # Low-level Prisma data access - always scoped by shopDomain
  graphql/
    queries/            # Admin API GraphQL query strings + fetch functions
    mutations/          # Admin API GraphQL mutation strings + execute functions
  hooks/                # Custom React hooks
  utils/
    constants/          # Route paths, nav links, status labels, config values
    helpers/            # Pure utility functions (date, string, rating)
    server/             # Server-only utilities
    validators/         # Input validators for actions/forms
  styles/               # Global styles
  db.server.js          # Singleton Prisma client
  shopify.server.js     # App init, OAuth, webhooks, session storage

extensions/
  widgets/              # Shopify Theme App Extension
    blocks/             # Liquid blocks (reviews-widget, star-rating, etc.)
    snippets/           # Shared Liquid snippets (stars.liquid)

docs/
  judgeme-features.md   # Competitive reference - full Judge.me feature map
  spark-features.md     # Spark Reviews features (current + roadmap)

prisma/
  schema.prisma         # Database schema

shopify.app.toml        # Main app config (committed, placeholder values)
shopify.app.dev.toml    # Dev environment config (gitignored)
shopify.app.prod.toml   # Prod environment config (gitignored)
```

---

## Routes

### Admin App Routes

| Route | Purpose |
|---|---|
| `app._index` | Dashboard - stats, recent reviews, quick actions |
| `app.reviews` | Reviews list - filter, sort, bulk moderate |
| `app.reviews.$reviewId` | Single review - moderate, reply, reject |
| `app.analytics` | Analytics - rating trends, volume, top products |
| `app.settings` | Settings layout with sidebar navigation |
| `app.settings._index` | Settings welcome panel |
| `app.settings.general` | Global review enablement |
| `app.settings.moderation` | Publishing and moderation rules |
| `app.settings.product-management` | Enable/disable reviews per product |
| `app.settings.widgets` | Widget customization, shown as a standalone settings page |
| `app.settings.emails` | SMTP config, request scope, email templates, and scheduling |
| `app.settings.import-export` | CSV import / export |
| `app.settings.plans` | Billing and plan management |
| `app.settings.coupon` | Coupon reward settings |
| `app.settings.review-collection` | Review request collection settings placeholder |
| `app.settings.social` | Social sharing and syndication placeholder |
| `app.settings.seo` | Google and SEO review metafield information |
| `app.settings.branding` | Global widget branding settings |
| `app.settings.notifications` | Admin notification settings |
| `app.settings.support` | Support contact page |

### Public / Proxy Routes

| Route | Purpose |
|---|---|
| `proxy.spark-reviews-widget` | App Proxy - review submissions (POST) + storefront data (GET) |
| `_index/route` | Public landing page |
| `auth.$` | OAuth catch-all |

### Webhook Routes

| Route | Topic | Action |
|---|---|---|
| `webhooks.app.uninstalled` | `app/uninstalled` | Soft-marks `Shop.uninstalledAt` |
| `webhooks.app.scopes_update` | `app/scopes_update` | Logs scope changes |
| `webhooks.orders.fulfilled` | `orders/fulfilled` | Queries product handles, queues review request email |
| `webhooks.gdpr` | `customers/data_request`, `customers/redact`, `shop/redact` | GDPR compliance - dispatches by topic |

---

## Theme Extension Blocks

Located in `extensions/widgets/blocks/`:

| Block | Handle | Description |
|---|---|---|
| `reviews-widget.liquid` | `reviews-widget` | Full reviews with stats, breakdown, carousel |
| `write-a-review.liquid` | `write-a-review` | Review submission modal |
| `star-rating.liquid` | `star-rating` | Star rating badge with avg + count |
| `review-counter.liquid` | `review-counter` | Store-wide or product review count |
| `floating-review-tab.liquid` | `floating-review-tab` | Persistent floating sidebar widget |

All blocks communicate with the app via the App Proxy at `/apps/spark-reviews-widget`.

---

## Data Layer

### Services (business logic)
- `review.service.js` - paginated reviews, bulk ops, stats, status updates
- `product.service.js` - product review queries
- `theme.service.js` - theme/Liquid operations
- `email.service.js` - Nodemailer SMTP; queue, process, send
- `email-template.service.js` - per-shop email templates
- `analytics.service.js` - review stats and dashboard metrics
- `import.service.js` - CSV import
- `billing.service.js` - Shopify Managed Pricing checks and local plan sync
- `coupon.service.js` - coupon reward discount-code generation

### Repositories (raw Prisma - always scoped by `shopDomain`)
- `review.repository.js`
- `review-request.repository.js` - `ReviewRequest` lifecycle: create, findByTokenHash, markSent/Clicked/Reviewed/Failed/Skipped, listByShop (with queue join)
- `product-management.repository.js`
- `shop-settings.repository.js`
- `email-queue.repository.js`

### Prisma Models
- **Session** - Shopify OAuth sessions
- **Shop** - one per merchant; SMTP config (encrypted password via `crypto.js`), moderation settings, email workflow settings, billing
- **Review** - rating (1-5), status, isVerifiedBuyer, orderId, publicReply, mediaUrls, source
- **ReviewRequest** - one row per product per fulfilled order; `tokenHash` (SHA-256), `status` (pending/sent/clicked/reviewed/failed/skipped/expired), `expiresAt`, links to `EmailQueue` via `emailQueueId`
- **ProductSettings** - per-product enabled/disabled
- **EmailQueue** - delayed email jobs; status: pending/processing/sent/failed/cancelled; `requestIds[]` links to `ReviewRequest`
- **EmailTemplate** - per-shop templates, selected request samples, and template settings
- **Coupon** - reward codes linked to review + shop

### Review Status Values
`pending | published | rejected | spam | archived`

---

## Metafields

### App-owned (product status)
- Namespace: `$app:spark-reviews`
- Key: `status`
- Type: `single_line_text_field`
- Access: `storefront: PUBLIC_READ`

### Standard (SEO / ratings)
- Namespace: `reviews`
- Key: `rating` - type: `rating` (scale 1.0-5.0)
- Key: `rating_count` - type: `number_integer`
- Synced after every review status change via `syncMetafieldsForProducts`

---

## Email System

Merchants configure their own SMTP credentials in **Admin -> Settings -> Email Settings**:

- **Gmail:** use an App Password (Google Account -> Security -> App Passwords)
- **SendGrid:** host `smtp.sendgrid.net`, username `apikey`, API key as password

SMTP passwords are encrypted at rest using AES-256-GCM via `app/utils/server/crypto.js`. Requires `EMAIL_SECRET_KEY` env var (32-byte base64). Falls back to plaintext storage if unset.

Email Templates provide four selectable review request samples. Saving an active sample marks it as the selected template for initial review request emails. Disabled samples cannot be selected for live request emails. The template modal preview and sample-send flow use the current unsaved modal content and branding values. Reminder emails continue to use the reminder template behavior unless redesigned separately.

Review request emails are queued in `EmailQueue` with `scheduledAt = now() + delayDays`. `processDueEmails` runs fire-and-forget from the root `app.jsx` loader on every admin page load. Atomic claiming moves rows `pending -> processing` before sending to prevent double-sends.

**Token flow (new):** A `ReviewRequest` row is created per product per order when the webhook fires. `generateToken()` produces a 64-char hex token; only its SHA-256 hash (`tokenHash`) is stored. The raw token goes in the email link as `review_token`. On submission the proxy hashes the incoming token and looks up `ReviewRequest` by hash. Token expires after 30 days.

**Legacy fallback:** Pre-`ReviewRequest` emails used `EmailQueue.id` as the token. The proxy still accepts these by falling back to `emailQueueRepository.getById(review_token)` when no `ReviewRequest` match is found.

---

## Billing

- **Spark Free:** up to 50 reviews, basic widgets, manual moderation
- **Spark Pro:** $2.99/month or $29.90/year, no trial, all features
- Implemented via Shopify Managed Pricing. The app sends merchants to Shopify's hosted plan selection page and uses billing checks plus the returned `plan_handle` to sync local plan state.
- Plan state stored in `Shop.planName`
- All Spark Pro-only features gated via `requirePlan(shop, "pro")` in `billing-gate.js`

### Dev Testing
Set `DEV_PLAN_OVERRIDE=pro` in `.env` to bypass Shopify billing during development. Ignored in production.

---

## Key Conventions

### Imports - always use `@/` alias
```js
import { emailService } from "@/services/email.service";
import { APP_PATHS } from "@/utils/constants/paths";
```

### Navigation
- Components: `useNavigate()` from `react-router`
- Loaders/actions: `redirect()` from `react-router`

### Loading States
Every button that fires a form submission must have a `loading` prop tied to submission state.

### Format on Save
Prettier is configured (4-space indent, double quotes, semicolons, 120-char line width). Run `npx prettier --write .` to format manually.

---

## Environment Variables

| Variable | Purpose |
|---|---|
| `SHOPIFY_API_KEY` | Shopify OAuth credentials |
| `SHOPIFY_API_SECRET` | Shopify OAuth secret |
| `DATABASE_URL` | PostgreSQL connection string (runtime) |
| `DIRECT_URL` | Direct PostgreSQL URL (migrations) |
| `SHOPIFY_APP_URL` | Public URL of the app |
| `SCOPES` | Comma-separated Shopify permission scopes |
| `VITE_APP_NAME` | Display name (default: "Spark Reviews") |
| `VITE_APP_HANDLE` | App handle (default: "spark-reviews") |
| `VITE_SUPPORT_EMAIL` | Support email shown in UI |
| `VITE_BILLING_HANDLE_FREE` | Free plan display handle |
| `VITE_BILLING_HANDLE_PRO` | Pro billing plan handle |
| `DEV_PLAN_OVERRIDE` | Force plan for dev testing (`free` or `pro`) |
| `EMAIL_SECRET_KEY` | 32-byte base64 key for AES-256-GCM SMTP password encryption (generate: `openssl rand -base64 32`) |

---

## Access Scopes

```
write_products    - metafield definitions + metafieldsSet + product reads
read_themes       - read theme files (embed status, installed blocks)
read_orders       - orders/fulfilled webhook payload delivery
write_discounts   - discountCodeBasicCreate for coupon rewards
read_files        - Shopify Files API (review media)
write_files       - upload review media to Shopify Files
```

---

## Deployment

1. Set all environment variables in your hosting provider
2. Set `NODE_ENV=production`
3. Run `npm run setup` (Prisma migrations)
4. Run `npm run build`
5. Run `npm run start`
6. Run `npm run deploy` to push app config to Shopify

Hosting options: [Google Cloud Run](https://shopify.dev/docs/apps/launch/deployment/deploy-to-google-cloud-run), [Fly.io](https://fly.io/docs/js/shopify/), [Render](https://render.com/docs/deploy-shopify-app)

---

## Documentation

- [`docs/spark-features.md`](docs/spark-features.md) - full Spark Reviews feature list (current + roadmap)
- [`docs/judgeme-features.md`](docs/judgeme-features.md) - Judge.me competitive feature reference
- [`CLAUDE.md`](CLAUDE.md) - AI coding assistant instructions

---

## Troubleshooting

### Database tables don't exist
```bash
npm run setup
```

### Windows: Prisma engine error
```env
PRISMA_CLIENT_ENGINE_TYPE=binary
```

### GDPR webhook "invalid topic" error
GDPR topics must use `compliance_topics` field in `shopify.app.toml`, not `topics`. See `shopify.app.toml` for correct format.

### Embedded app navigation breaks
Use `useNavigate()` from `react-router` in components and `redirect()` from `react-router` in loaders/actions. Never use `window.location`.

### Webhooks not updating
App-specific webhooks are configured in `shopify.app.toml` and synced on `npm run deploy`. For shop-specific webhooks, reinstall the app to trigger `afterAuth`.
