# Spark Reviews - Feature Documentation

> Production Shopify review management app built with React Router 7, Polaris, Prisma/PostgreSQL.
> App handle: `spark-reviews` | Support: recoverysupport@swiftnine.com

---

## Plans

### Spark Free
- Up to 50 reviews
- Core storefront widgets
- Manual moderation
- Email support

### Spark Pro ($2.99/month, or $29.90/year and save 17%)
- Unlimited reviews
- All widget styles and advanced widget settings
- Auto-publish rules and advanced moderation
- Review request emails with merchant SMTP configuration
- CSV import and export
- Photo and video reviews
- Analytics dashboard
- Priority support

---
## Status Legend

| Status | Meaning |
|---|---|
| Done | Shipped and working |
| To do | Planned or awaiting feature approval |
| In progress | Currently being built |
| Not planned | Not planned |

---
## 1. Review Collection

| Feature | Status | Plan | Notes |
|---|---|---|---|
| Auto email after order fulfilled | Done | Spark Pro | Via order webhooks into `EmailQueue` |
| Configurable delay | Done | Spark Pro | `Shop.emailDelayDays` and `emailDelayUnit` |
| Reminder emails | Done | Spark Pro | `Shop.emailReminderEnabled`, `emailReminderDays`, `emailReminderUnit` |
| Order trigger: created, paid, fulfilled | Done | Spark Pro | Webhook routes queue requests when the configured trigger matches |
| Order trigger: delivered or archived | Done | Spark Pro | Handled from order update webhook based on order state |
| Skip reviewed products | Done | Spark Pro | Uses `reviewRequestRepository.hasReviewedForProduct()` |
| Limit products per order | Done | Spark Pro | `Shop.emailMaxProductsPerOrder`, default 5 |
| Per-product request scope | Done | Spark Pro | `Shop.emailRequestScope`: order email or product-level emails |
| Selected email request sample | Done | Spark Pro | Selected active sample controls initial request email content |
| Verified buyer via review token | Done | Spark Pro | Raw token in email link, SHA-256 hash stored in `ReviewRequest.tokenHash` |
| Request cooldown period | To do | Spark Pro | Not implemented yet |
| Manual request sending per order | To do | Spark Pro | Manual queue action not implemented yet |
| Shareable Write a Review links | To do | Spark Free | Public share links are not implemented yet |
| Star-rating-only request flow | To do | Spark Free | Not implemented yet |
| In-email review form | Not planned | - | Complex and not planned |
| SMS review requests | Not planned | - | Not planned |
| QR codes | Not planned | - | Not planned |

---
## 2. Display Widgets

### Theme Extension Blocks (`extensions/widgets/blocks/`)

| Widget | Block Handle | Status | Plan |
|---|---|---|---|
| Full reviews widget (filterable, sortable, carousel) | `reviews-widget` | Done | Free |
| Write a Review modal | `write-a-review` | Done | Free |
| Star rating badge | `star-rating` | Done | Free |
| Review counter | `review-counter` | Done | Free |
| Floating sidebar tab | `floating-review-tab` | Done | Free |
| Cards carousel | `cards-carousel` | To do | Free |
| Testimonial carousel | `testimonial-carousel` | To do | Free |
| Reviews grid | `reviews-grid` | To do | Free |
| Timed pop-up reviews | `reviews-popup` | To do | Free |
| Happy Customers / All Reviews page | `happy-customers` | To do | Free |
| Medals / trust badges | `trust-badges` | To do | Free |
| Review snippets (near Add to Cart) | - | Not planned | - |
| AI reviews summary | - | Not planned | - |
| UGC / Instagram media grid | - | Not planned | - |

### Widget Settings (Admin)
- Widget customization page: `app/routes/app.settings.widgets.jsx` Done
- Per-block colors, text labels (via Shopify section settings in Liquid) Done

---

## 3. Review Moderation

| Feature | Status | Plan | Notes |
|---|---|---|---|
| Auto-publish all | Done | Free | `Shop.moderationMode = "auto_publish"` |
| Manual moderation | Done | Free | `Shop.moderationMode = "manual"` |
| Auto-publish: min star rating | Done | Free | `Shop.minRatingToPublish`; reviews below threshold held as pending |
| Keyword blocklist | Done | Free | `Shop.blockedKeywords` (one per line); matching reviews held as pending regardless of mode |
| Minimum review length | Done | Free | `Shop.minReviewLength`; shorter reviews rejected at proxy with 400 |
| Verified buyers only | Done | Free | `Shop.verifiedBuyersOnly`; organic widget submissions blocked when enabled |
| Prevent duplicate reviews | Done | Free | `Shop.allowDuplicateReviews = false`; same email+product rejected with 409 |
| Public reply | Done | Free | `Review.publicReply` |
| Private reply | Done | Free | `Review.privateNote` |
| Bulk approve / reject / spam / archive | Done | Free | Bulk actions on reviews list |
| Profanity filter | To do | Free | `Shop.profanityFilter` enum: off/replace/hide |
| Pin / feature a review | To do | Free | `Review.isPinned` boolean |
| Show support info before negative review | To do | Free | `Shop.supportInfoText` shown in widget when rating <= 2 |
| Reject reasons | Done | Free | Dropdown with preset reasons |
| Spam filter | Not planned | - | Not planned |
| AI reply drafts | Not planned | - | Not planned |
| AI sentiment analysis | Not planned | - | Not planned |
| Transparency / authenticity scores | Not planned | - | Not planned |

---

## 4. Email System

| Feature | Status | Plan | Notes |
|---|---|---|---|
| Custom SMTP per shop | Done | Spark Pro | Host, port, user, and encrypted password stored in `Shop` |
| Gmail App Password support | Done | Spark Pro | Documented in settings |
| SendGrid SMTP support | Done | Spark Pro | Documented in settings |
| Review request email samples | Done | Spark Pro | Four selectable samples backed by `EmailTemplate` rows |
| Selected request template | Done | Spark Pro | Active selected sample is used for initial review request emails |
| Disabled-template protection | Done | Spark Pro | Disabled samples cannot be saved as selected request templates |
| Reminder email template | Done | Spark Pro | Reminder queue rows continue to use the `reminder` template behavior |
| Coupon email template | Done | Spark Pro | Reward email template used by coupon rewards |
| Sample email send | Done | Spark Pro | Uses the current unsaved preview payload and modal branding values |
| Email delay scheduling | Done | Spark Pro | `EmailQueue.scheduledAt` controls delayed sends |
| Atomic email processing | Done | Spark Pro | `pending -> processing` before send, prevents double-send |
| Email branding (logo, color, CTA text) | Done | Spark Pro | `Shop.emailLogoUrl`, `emailPrimaryColor`, `emailCtaText` configured in Email Settings |
| BCC admin on customer emails | Done | Spark Pro | When `notifCopyToCustomerEmail` is on, admin emails are BCC'd on outbound customer emails |
| Live email preview | Done | Spark Pro | Full-screen desktop/mobile preview in Email Templates |
| Email tone-of-voice setting | To do | Spark Pro | Not implemented yet |
| Drag-and-drop editor | To do | Spark Pro | Block-based email builder not implemented |
| Multi-language templates | Not planned | - | Not planned |
| Custom sender domain (DMARC) | Not planned | - | Not planned |

---

## 5. SEO

| Feature | Status | Notes |
|---|---|---|
| Product metafields: `reviews.rating` | Done | Written after every status change |
| Product metafields: `reviews.rating_count` | Done | Written after every status change |
| Standard metafield definitions enabled | Done | `standardMetafieldDefinitionEnable` in `afterAuth` |
| Google Rich Snippets via metafields | Done | Shopify auto-generates JSON-LD from standard metafields |
| Google Shopping Product Reviews feed | Not planned | Not planned |

---

## 6. Social and Syndication

| Feature | Status | Plan | Notes |
|---|---|---|---|
| Shop App sync | To do | Free | Via standard `reviews.rating` metafields (may auto-sync) |
| Social proof banner sharing | To do | Free | Generate shareable text/image per product review |
| Google Business Profile sync | Not planned | - | Not planned |
| Google Shopping feed | Not planned | - | Not planned |
| Meta (FB/IG Shop) syndication | Not planned | - | Not planned |
| TikTok Shop syndication | Not planned | - | Not planned |

---

## 7. Import and Export

| Feature | Status | Plan | Notes |
|---|---|---|---|
| CSV import | Done | Spark Pro | `import.service.js` - Judge.me compatible format |
| CSV export | Done | Spark Pro | Full review metadata |
| Email notification on import complete | To do | Spark Pro | Send to merchant email when import finishes |
| Import from AliExpress | Done | Spark Pro | App-import flow supports product reviews or store reviews |
| Import from Amazon | Not planned | - | Not planned |
| Import from Loox / Yotpo / Stamped | Not planned | - | Generic CSV covers these |
| SKU-based product matching on import | Not planned | - | Not planned |

---

## 8. Loyalty, Coupons, and Referrals

| Feature | Status | Plan | Notes |
|---|---|---|---|
| Auto-generate coupon after review | Done | Spark Pro | `coupon.service.js` creates discount codes after eligible approved reviews |
| Static discount code | Done | Spark Pro | Single universal code configuration |
| Dynamic unique coupon codes | To do | Spark Pro | `CouponCodePool` model - upload list, assign one per reviewer |
| Multi-tier coupons (text/photo/video) | Not planned | - | Not planned |
| Referral widget | Not planned | - | Not planned |
| Loyalty integrations (Smile.io etc.) | Not planned | - | Not planned |

---

## 9. Product and Group Management

| Feature | Status | Plan | Notes |
|---|---|---|---|
| Per-product enable/disable reviews | Done | Free | `ProductSettings.status` |
| Per-product settings page | Done | Free | `app.settings.product-management_.$productId` |
| Product grouping (share reviews) | To do | Spark Pro | `ProductGroup` model, 4 grouping methods |
| Bundle reviews | Not planned | - | Not planned |
| Cross-store syndication | To do | Spark Pro | Shop Group token + SKU matching across stores |

---

## 10. Analytics and Reporting

| Feature | Status | Plan | Notes |
|---|---|---|---|
| Total reviews count | Done | Free | Dashboard stats |
| Average rating | Done | Free | Dashboard stats |
| Rating breakdown (distribution) | Done | Free | Analytics page |
| Reviews over time chart | Done | Spark Pro | Analytics page |
| Most reviewed products | Done | Spark Pro | Analytics page |
| Pending reviews count | Done | Free | Dashboard |
| Reviews by source | To do | Spark Pro | `Review.source` field exists (organic/request) |
| Reviews by location | To do | Spark Pro | Requires location capture in proxy |
| Revenue attributed to reviews | To do | Spark Pro | Track order -> review conversion |
| Email insights (sent/opened/clicked) | Not planned | - | Not planned (SMTP doesn't provide open/click tracking) |

---

## 11. Admin Notifications

| Feature | Status | Plan | Notes |
|---|---|---|---|
| Notify admin on new review | Done | Spark Pro | `notifNewReview`; fires via `notificationService.notifyAfterReviewCreated` from proxy |
| Up to 3 recipient emails | Done | Spark Pro | `ShopNotificationSettings.notifEmail1-3` |
| Negative review threshold | Done | Spark Pro | `notifNegativeThreshold`: none / all / lt4 / lt3 / lt2 |
| Separate inbox for negative reviews | Done | Spark Pro | `notifNegativeAltEnabled` + `notifNegativeEmail1-3` |
| BCC admin on outbound customer emails | Done | Spark Pro | `notifCopyToCustomerEmail`; BCC injected in `email.service.processDueEmails` |
| Admin notification settings page | Done | Spark Pro | `app/routes/app.settings.notifications.jsx` |
| Notifications help page | Done | Free | `app/routes/help.notifications/route.jsx` |
| Notify on pending review (moderation queue) | To do | Spark Pro | Alert when a review is held for manual review |
| Notify on new question | To do | Spark Pro | "Coming soon" - waiting for Q&A feature |
| Digest / batched notifications | Not planned | - | Not planned |

---

## 12. GDPR and Compliance

| Feature | Status | Notes |
|---|---|---|
| `customers/data_request` webhook | Done | Logs receipt; no deletion (portability request) |
| `customers/redact` webhook | Done | Anonymizes email, name, privateNote; deletes EmailQueue + Coupon rows |
| `shop/redact` webhook | Done | Hard-deletes all shop data in `db.$transaction` |
| `app/uninstalled` webhook | Done | Soft-marks `Shop.uninstalledAt` (audit trail) |
| Multi-tenant data scoping | Done | All queries scoped by `shopDomain` |
| GDPR webhooks via `compliance_topics` | Done | Correct TOML field; consolidated in `webhooks.gdpr.jsx` |

---

## 13. App Architecture

| Component | Detail |
|---|---|
| Framework | React Router 7 (full-stack, file-based routing) |
| Language | JavaScript (not TypeScript) |
| UI | Shopify Polaris only |
| Database | PostgreSQL via Prisma |
| Session storage | `@shopify/shopify-app-session-storage-prisma` |
| Admin API version | `2026-07` (October 2025) |
| App Proxy | `/apps/spark-reviews-widget` -> internal `/proxy/spark-reviews-widget` |
| Metafield namespace (app-owned) | `$app:spark-reviews` -> key: `status` |
| Metafield namespace (standard) | `reviews` -> keys: `rating`, `rating_count` |
| Extension type | Theme App Extension (`extensions/widgets/`) |
| Billing | Shopify Managed Pricing - hosted plan selection and local plan sync |
| Email delivery | Merchant-configured SMTP (Nodemailer) |
| Notification settings | `ShopNotificationSettings` (1:1 with Shop, `shopDomain @id`, cascade delete) |

---

## Planned Roadmap (Priority Order)

### Phase A - Settings UI Restructure
Two-panel layout: category left nav + settings right panel across all settings routes.

### Phase B - DB Schema Additions
New fields on `Shop`, new `CouponCodePool` model, new `ProductGroup` model, `Review.isPinned`.

### Phase C - Review Collection Features
Order triggers (Paid/Delivered), repeat prevention, cooldown, shareable links, star-rating-only, manual requests.

### Phase D - Moderation Features
Profanity filter, custom blocklist, pin review, support info before negative review.

### Phase E - Email Enhancements
Logo upload, tone setting, live preview.

### Phase F - Loyalty and Product Groups
Dynamic coupon codes, product grouping across listings.

### Phase G - Analytics Expansion
Reviews by source, by location, revenue attribution.

### Phase H - New Liquid Extension Blocks
Cards carousel, testimonial carousel, reviews grid, timed pop-up, Happy Customers page, trust badges.

### Phase I - Documentation (current)
`docs/judgeme-features.md`, `docs/spark-features.md`, updated `README.md`.

---

## Key Constants Reference

| Constant | File | Value |
|---|---|---|
| `APP_NAME` | `app/utils/constants/app.js` | `"Spark Reviews"` (env: `VITE_APP_NAME`) |
| `APP_HANDLE` | `app/utils/constants/app.js` | `"spark-reviews"` (env: `VITE_APP_HANDLE`) |
| `SUPPORT_EMAIL` | `app/utils/constants/app.js` | `"recoverysupport@swiftnine.com"` |
| `BILLING_PLAN_HANDLES.PRO` | `app/utils/constants/app.js` | `"spark-pro"` |
| `METAFIELD_NAMESPACES.APP_REVIEWS` | `app/utils/constants/metafields.js` | `"$app:spark-reviews"` |
| `METAFIELD_NAMESPACES.STANDARD_REVIEWS` | `app/utils/constants/metafields.js` | `"reviews"` |
| `GID_PREFIXES.PRODUCT` | `app/utils/constants/metafields.js` | `"gid://shopify/Product/"` |
| Proxy external URL | `shopify.app.toml` | `/apps/spark-reviews-widget` |
| Proxy internal route | `app/routes/` | `proxy.spark-reviews-widget.jsx` |
