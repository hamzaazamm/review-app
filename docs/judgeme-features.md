# Judge.me — Comprehensive Feature Reference

> Researched May 2026. Used as competitive reference for Spark Reviews roadmap planning.

---

## Pricing Plans

### Forever Free ($0/month)
- Unlimited product and store reviews
- Unlimited photo and video reviews
- Unlimited review request emails
- Unlimited review storage
- Google Rich Snippets (JSON-LD / Microdata)
- Core widgets: Review Widget, Star Rating Badge, Reviews Carousel
- Cards Carousel, Testimonial Carousel, Video Carousel, Reviews Grid
- UGC Instagram Shopping / Media Grid
- Trust Badges and Medals
- Pop-up and Floating Sidebar widget
- Happy Customers Page (All Reviews Page)
- Questions and Answers widget
- Auto-publish rules
- Spam and Profanity filter
- Reply to reviews (public and private)
- 38-language widget support (automatic default translations)
- Widget colors, header themes, widget text customization
- Smart email templates
- Email logo customization
- Live preview for customization
- Import from: AliExpress, Amazon, Etsy, Google Business Profile, other apps, spreadsheets, Shop app
- Social proof banners
- SEO rich snippets
- Dedicated listing on Judge.me reviews site
- Verified Buyer badge
- Shop App review sync
- QR codes and shareable links for review collection
- 24/7 email and chat support
- SOC 2 Type 2 and ISO 27001 compliance
- Judge.me branding on widgets and emails (limitation)

### Awesome Plan ($15/month)
Everything in Free, plus:
- Remove Judge.me branding from all widgets and emails
- AI review summary widget (product-level and store-level)
- AI reply draft generation (tone-of-voice customization)
- AI auto-translation of review content (38 languages)
- AI sentiment analysis and advanced publishing rules
- AI review highlights and keyword extraction
- Product grouping — 4 methods: manual, tags, collections, product name matching
- Bundle reviews (shared across bundle and component products)
- Q&A widget
- Custom review forms (extra rating attributes, custom questions)
- Full CSS customization of widgets
- Custom email sender domain (DMARC verification)
- Drag-and-drop email editor
- Advanced email text customization
- Multi-language email templates
- Email tone-of-voice customization
- Custom star icons
- Multilingual sorting
- Review content auto-translation for shoppers
- Google Shopping Product Reviews feed syndication
- TikTok Shop review syndication
- Meta (Facebook and Instagram Shop) review syndication
- Google Business Profile review sync (7-day automatic refresh)
- Referrals and coupons system
- Multi-tier coupon discounts (text / photo / video review tiers)
- Cross-store review syndication (SKU matching across stores)
- Delivered order trigger with fallback to Fulfilled
- Product prioritization in review request emails
- All integrations unlocked (Klaviyo, Mailchimp, Omnisend, Gorgias, Tidio, SMSBump, Smile.io, etc.)
- Review transparency badges
- SentimoAI moderation integration
- 15-day free trial

---

## 1. Review Collection

### Email Review Requests
- Automatic scheduling post-fulfillment or post-delivery
- Up to 3 reminder emails per order
- Media reminder email (prompt photo after text-only review)
- Post-review email (can include store review request + product recommendations)
- In-email review form (submit rating without leaving inbox)
- Per-product separate emails or consolidated single email per order
- Request up to 7 products per order
- Delay range: 0–365 days or 0–24 hours after trigger
- Follow-up delay: 0–365 days
- Custom fixed send time (hourly, by store timezone)
- Separate timing for domestic / international / POS orders

### Order Trigger Events
- Order Created
- Order Paid
- Order Fulfilled
- Order Delivered (Awesome; fallback to Fulfilled if delivery never updates)
- Order Archived

### Repeat Order and Variant Controls
- Prevent repeat requests for previously purchased products
- Request frequency: unlimited, by order count (1–10), or cooldown period (1–365 days)
- Request each product variant separately or at product level

### Other Collection Methods
- SMS review requests via SMSBump or ConvertWay
- WhatsApp review requests via Shopify Flow
- Web Push notifications (via PushOwl)
- QR codes (in-store / packaging — supports email verification before submission)
- Shareable "Write a Review" links
- Multi-step review collection flows
- Star-rating-only collection option (no text required)
- Review collection from Shopify Customer Accounts widget
- Manual review request sending (individual orders)
- New request triggers: Created, Paid, Archived

---

## 2. Display Widgets (19 total)

| Widget | Description |
|---|---|
| Review Widget | Main product page reviews, filterable + sortable |
| Star Rating Badge | Average rating + count on product and collection pages |
| Write a Review Form | Multi-step submission form |
| Cards Carousel | Card-style carousel for any page |
| Testimonial Carousel | Quote-style auto-sliding text testimonials |
| Videos Carousel | Carousel showcasing photo and video UGC |
| Reviews Grid | Flexible grid layout |
| Pop-up Reviews | Timed popup of top reviews during browsing |
| AI Reviews Summary | AI-generated summary of all store/product reviews |
| Review Snippets | Best reviews near the Add to Cart button |
| Q&A Widget | Community-driven product questions and answers |
| Happy Customers Widget | Dedicated page with all product + store reviews (tabbed) |
| Floating Reviews Tab | Persistent sidebar tab |
| Medals | Trust badges |
| Verified Reviews Counter | Count of verified reviews |
| All Reviews Counter | Total count + aggregate rating |
| UGC Instagram Shopping / Media Grid | Shoppable grid of Instagram posts |
| Customer Account Extension | Submit reviews from Shopify Customer Accounts |
| Reviews Carousel | Rotating homepage display of top reviews |

### Widget Customization
- Colors (background, text, stars, borders)
- Header themes
- Widget text (all labels, buttons, headings)
- Custom star icons (Awesome)
- Full CSS override (Awesome)
- Live preview for all widgets
- Multilingual text per locale
- Show/hide reviewer name
- Show/hide product name in carousels
- Picture display: disabled / product / review pictures
- Floating Tab: position and style
- Pop-up: timed display control

---

## 3. Review Moderation

### Publishing Rules
- Auto-publish all reviews
- Manual moderation (approve before publishing)
- Auto-publish with rules: verified buyers only, minimum star rating threshold
- Review curation tab for rating-based publishing rules

### Content Filtering
- Profanity filter: off / replace with asterisks / replace and hide / hide entirely
- Custom blocklist (words and phrases, one per line)
- Spam filter powered by OOPSpam
- SentimoAI integration for automated moderation

### Review Management
- Public reply (visible below review)
- Private reply (email only to reviewer)
- AI reply draft generation (Awesome)
- Bulk moderation actions
- Review pinning / featuring (carousel, top of widget)
- Review source tags
- Product management dashboard
- Show customer support info before negative review submission

### Authenticity and Trust
- Verified Buyer badge (auto-matched to customer list)
- Badge cannot be manually added by merchants
- Star ratings cannot be edited by merchant
- Reviewer notified of any edits; can disapprove
- Transparency Score (% of published verified reviews)
- Authenticity Score (% of verified reviews among all published)
- Review Transparency Badges
- Auto-verification for reviews imported from Loox, Yotpo, Stamped

---

## 4. Email System

- Custom sender domain (DMARC verification) (Awesome)
- Drag-and-drop email editor (Awesome)
- Smart / Legacy / Full HTML template styles
- Four template designs: Single product, Multi-product, Picture-first, Full HTML
- Live preview for email editing
- Centralized email customization settings
- Email logo customization
- Multi-language email templates (Awesome)
- Email tone-of-voice customization (Awesome)
- Test email send

---

## 5. SEO

- Google Rich Snippets (JSON-LD — default)
- Microdata format (alternative)
- Structured data auto-injected on product pages
- Google Shopping Product Reviews feed (Awesome)
- Star ratings in Google search results
- Happy Customers page increases crawlable review content
- Integrations: Plug in SEO, JSON-LD for SEO, Schema Plus, SEO Booster, AVADA SEO, SmartSEO, Yoast, SEOAnt

---

## 6. Social and Syndication

- Google Shopping Product Reviews sync (Awesome)
- Google Business Profile review sync (Awesome — every 7 days)
- Meta (Facebook Shop + Instagram Shop) syndication (Awesome)
- TikTok Shop syndication (Awesome)
- Shop App (Shopify consumer app) review sync (Free)
- Etsy review sync (automatic, SKU-matched)
- Social Proof Banner generator
- Share reviews and star ratings on social media (X, Facebook, Instagram)

---

## 7. Import and Export

### Import Sources
- AliExpress (Chrome extension; auto-sync every 7 days)
- Amazon (Chrome extension)
- Etsy (JSON file or automatic sync)
- Google Business Profile
- Loox / Yotpo / Stamped.io (CSV; auto-verified)
- Other apps (generic CSV/spreadsheet)
- Judge.me CSV template (SKU matching or manual mapping)
- Shop App

### Import Options
- CSV import wizard
- Import Q&A (CSV, XLS, XLSX)
- Email notification on import completion (success/failure breakdown)

### Export
- Export all reviews to CSV (with full metadata)
- Export Q&A to CSV
- Filter and export subsets

---

## 8. Loyalty, Coupons, and Referrals

### Coupons for Reviews (Awesome)
- Auto-generate and send unique coupon codes after review
- Reward conditions: any reviewer, verified buyers only, verified buyers of reviewed product
- Single (static) discount code
- Dynamic unique codes — upload a list; each reviewer gets a unique code
- Multi-tier discounts: different amounts for text-only / photo / video reviews
- Coupon delivery via email
- Consolidated with Shopify Discounts

### Referrals (Awesome)
- Widget on Thank You / Order Status page
- Customer receives unique referral link
- 1-way rewards: only new customers get discount
- 2-way rewards: both customer + friend get discounts
- Restrict to new customers only (prevents self-referral)
- Revenue tracking for referral-generated orders

### Third-Party Loyalty Integrations
Smile.io, LoyaltyLion, Gratisfaction, Gameball, Kangaroo Rewards, Appstle, Akohub, Beans, Swell, Flits, Rivo

---

## 9. Product and Group Management

### Product Groups (Awesome)
- Share reviews across multiple Shopify product listings
- 4 grouping methods: manual, by Shopify tags, by collections, by product name matching
- Dynamic group creation (groups update automatically when tags change)
- Bundle reviews: reviews appear on both bundle and component product pages

### Cross-Store Syndication (Awesome)
- Link multiple Shopify stores via Shop Group
- Sync reviews across stores via SKU matching
- Both past and future reviews included
- Requires identical SKUs across stores
- Management only in originating store dashboard

### Per-Product Settings
- Enable/disable review collection per product
- Product Management dashboard

---

## 10. Analytics and Reporting

### Review Reports
- Reviews received over time (24 hours / 7 days / 30 days)
- Average rating by creation date
- Rating breakdown (distribution chart)
- Reviews by source
- Reviews by location
- Most reviewed products
- Email insights: Sent / Opened / Clicked / Reviews Written / Reviews Published
- Conversion rates for review request emails

### Revenue Reports
- Revenue generated by Judge.me (attributed orders)
- Orders generated by Judge.me
- Revenue sources breakdown

### Trust Metrics
- Transparency Score
- Authenticity Score

---

## 11. Q&A (Questions and Answers)

- Q&A widget on product pages (Awesome)
- Community-driven — any visitor can ask or answer
- Import Q&A from CSV/XLS/XLSX
- Export Q&A to CSV
- Spam filtering applies to Q&A
- Merchants can reply to questions

---

## 12. Custom Forms (Awesome)

- Add custom questions to Review Widget and review request emails
- Rated attributes (e.g., Fit, Quality, Value as separate star ratings)
- Free-text questions
- Multiple custom question types
- Custom questions appear in email forms and on-page widget

---

## 13. Multi-Language and Localization

- 38 languages for widget-facing text (all plans)
- Automatic locale detection
- Multilingual sorting (Awesome)
- AI auto-translation of review content for shoppers (Awesome)
- Multi-language email templates (Awesome)
- Admin dashboard in 5 languages: English, French, Spanish, Italian, Portuguese
- Integration with Weglot and Hextom
- Multi-language AI review summary

---

## 14. Integrations (100+)

| Category | Apps |
|---|---|
| Email Marketing | Klaviyo, Mailchimp, Omnisend, AVADA, Contlo, Seguno, ActiveCampaign |
| SMS and Push | SMSBump, ConvertWay (WhatsApp + SMS), PushOwl |
| Customer Support | Gorgias, Tidio, Zendesk, Re:amaze, Slack |
| Loyalty and Rewards | Smile.io, LoyaltyLion, Gratisfaction, Gameball, Kangaroo Rewards, Appstle, Akohub, Beans, Swell, Flits, Rivo |
| Shipping / Triggers | AfterShip, Reviewbit, Dondy |
| Upsell / Personalization | ReConvert, Wiser, Also Bought, iCart, LimeSpot, MBC Bundles, Rebuy Engine, Pumper Bundles |
| Page Builders | PageFly, LayoutHub, Zipify, EComposer, Foxify, Vajro, Shopney, Veda, Tapcart |
| Search Apps | Searchanise, BoostCommerce, Sparq, Flash Search |
| SEO Apps | Plug in SEO, JSON-LD for SEO, Schema Plus, SEO Booster, AVADA SEO, SmartSEO, Yoast, SEOAnt |
| Translation | Weglot, Hextom |
| Social Proof Popups | Fomo, Recently, ProveSource, Nextsale |
| Workflow Automation | Shopify Flow, Zapier, Make (Integromat), Appy Pie, Mesa, Mechanic |
| Moderation | SentimoAI |
| Syndication | Meta, TikTok Shop, Google Shopping, Google Business Profile, Shop App, Etsy |

---

## 15. Shopify Flow Integration

### Triggers (Judge.me → Flow)
- New review received
- Review request ready

### Actions (Flow → Judge.me)
- Send a review request for an order
- Override automated sending/skipping per order

### Common Use Cases
- Send review data to Google Sheets
- Send event to Klaviyo when review submitted
- Auto-create Gorgias ticket on low-rating review
- Send review requests via SMS/WhatsApp

---

## 16. Developer / API

- REST API v1 at `https://judge.me/api/v1`
- Public API token: client-side GET requests (widget data)
- Private API token: server-side read/write
- Key endpoints: `POST /reviews`, `POST /orders/send_manual_review_request`, `GET /products/-1`
- Webhooks for review events
- OpenAPI specification
- Platform-independent widget API (JavaScript, for headless storefronts)
- Zapier, Make, Mesa, Mechanic, Appy Pie connectors

---

## 17. Security and Compliance

- SOC 2 Type 2 certified
- ISO 27001 certified
- GDPR compliant
- CCPA compliant
- AWS-powered encryption
- Trust portal for compliance documentation
- DMARC verification for custom sender domains
- Spam filter powered by OOPSpam

---

## Known Limitations

- Free plan shows "Powered by Judge.me" branding on all widgets and emails
- Product grouping, Q&A, custom forms, cross-store syndication, and AI features are Awesome-only
- Klaviyo integration is Awesome-only
- Google Shopping feed is Awesome-only
- API-created reviews cannot be verified or deleted
- Reviews Carousel shows the same 15 reviews on all pages (not product-specific)
- UGC Media Grid fixed at 3-column, 9 posts displayed
- Shopify only (no WooCommerce, Wix, Squarespace)
- Cross-store syndication requires all stores on the Awesome plan

---

## Recent Feature Timeline (2025–2026)

| Date | Feature |
|---|---|
| Mar 2026 | AI sentiment analysis + advanced publishing rules; new order trigger types; email verification for QR codes |
| Feb 2026 | Reviews Grid widget; Mailchimp integration; Social Proof Banner; AI review summary; Bundle reviews |
| Jan 2026 | Multi-language review display; AliExpress auto-sync; Multi-language AI summary |
| Dec 2025 | Product Management dashboard; Coupon consolidation with Shopify Discounts; Free plan header themes; Cards Carousel |
| Nov 2025 | Expanded media gallery; Auto-verification for imported reviews; Interactive setup wizard; Q&A widget (beta) |
| Oct 2025 | TikTok expansion (UK, DE, ES); Live preview for Star Rating Badge and Pop-up |
| Sep 2025 | Custom sender domain for review requests |
| Aug 2025 | Customer support info before negative review; Video Carousel widget |
| Jul 2025 | Multi-tier coupons; WhatsApp/SMS via Flow; Testimonial Carousel; Etsy auto-sync |
| Jun 2025 | Review content auto-translation; QR codes; shareable links; star-rating-only option |
| May 2025 | Multi-tier coupon discounts; POS order timing controls |
| Apr 2025 | Transparency badges; Google Business Profile sync; multi-language email customization |
| Mar 2025 | Multilingual sorting; TikTok Shop syndication launch |
