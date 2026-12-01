import { PublicHero, PublicShell } from "@/components/public/PublicLayout";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import styles from "./styles.module.css";

const SECTIONS = [
  {
    id: "getting-started",
    label: "Getting started",
    guides: [
      { title: "Install and open the app", desc: "Connect Spark Reviews to Shopify and open the embedded admin app.", href: "/app" },
      { title: "Enable the app embed", desc: "Turn on the Spark Reviews app embed before adding storefront widgets.", href: PUBLIC_PATHS.helpWidgets },
      { title: "Branding basics", desc: "Set global colors and radius for review widgets.", href: PUBLIC_PATHS.helpBranding },
    ],
  },
  {
    id: "widgets",
    label: "Widgets",
    guides: [
      { title: "Widget setup guide", desc: "General setup flow for theme app blocks and the app embed.", href: PUBLIC_PATHS.helpWidgets },
      { title: "Reviews Widget", desc: "Full product review list with filters, sorting, media, and pagination.", href: PUBLIC_PATHS.helpReviewsWidget },
      { title: "Star Rating Badge", desc: "Compact product rating and review count block.", href: PUBLIC_PATHS.helpStarRatingBadge },
      { title: "Write a Review", desc: "Storefront review submission button and modal.", href: PUBLIC_PATHS.helpWriteReview },
      { title: "Floating Reviews Tab", desc: "Persistent reviews launcher powered by the app embed.", href: PUBLIC_PATHS.helpFloatingReviewsTab },
      { title: "All Reviews Counter", desc: "Store-wide social proof counter for any compatible page.", href: PUBLIC_PATHS.helpAllReviewsCounter },
    ],
  },
  {
    id: "analytics",
    label: "Analytics",
    guides: [
      { title: "Analytics overview", desc: "KPI cards, request funnel, top products, source breakdown and date filters.", href: PUBLIC_PATHS.helpAnalytics },
    ],
  },
  {
    id: "collect",
    label: "Collect reviews",
    guides: [
      { title: "Request reviews", desc: "Configure request-review workflows, scheduling, and verified buyer links.", href: PUBLIC_PATHS.helpRequestReviews },
      { title: "Email templates", desc: "Choose the selected request sample, preview it, and send test emails.", href: PUBLIC_PATHS.helpEmailTemplates },
      { title: "Import reviews", desc: "Bring reviews from CSV or supported review apps.", href: PUBLIC_PATHS.helpImportReviews },
    ],
  },
  {
    id: "manage",
    label: "Manage reviews",
    guides: [
      { title: "Publishing and moderation", desc: "Choose auto-publish or manual review and control spam rules.", href: PUBLIC_PATHS.helpModeration },
      { title: "Product management", desc: "Control product-level review visibility and eligibility.", href: PUBLIC_PATHS.helpProductManagement },
      { title: "Admin notifications", desc: "Configure internal alerts for new and negative reviews.", href: PUBLIC_PATHS.helpNotifications },
    ],
  },
  {
    id: "rewards",
    label: "Discount & Rewards",
    guides: [
      { title: "Coupon rewards", desc: "Automatically send discount codes to customers when their review is approved.", href: PUBLIC_PATHS.helpCouponRewards },
    ],
  },
  {
    id: "account",
    label: "Account",
    guides: [
      { title: "Plans and pricing", desc: "Compare Spark Starter and Spark Pro.", href: PUBLIC_PATHS.pricing },
      { title: "Support", desc: "Contact support and find self-service resources.", href: PUBLIC_PATHS.contact },
      { title: "Privacy", desc: "Review data handling, retention, and privacy details.", href: PUBLIC_PATHS.privacy },
    ],
  },
];

export default function DocsPage() {
  return (
    <PublicShell>
      <PublicHero eyebrow="Documentation" title="Find the right Spark Reviews guide.">
        Browse setup guides by workflow: getting started, widgets, review collection, management, and account settings.
      </PublicHero>

      <div className={styles.layout}>
        <nav className={styles.sidebar} aria-label="Documentation sections">
          {SECTIONS.map((section) => (
            <a key={section.id} href={`#${section.id}`} className={styles.sidebarLink}>
              {section.label}
            </a>
          ))}
        </nav>

        <main className={styles.main}>
          {SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className={styles.section}>
              <h2>{section.label}</h2>
              <div className={styles.guideGrid}>
                {section.guides.map((guide) => (
                  <a key={guide.title} href={guide.href} className={styles.guideCard}>
                    <strong>{guide.title}</strong>
                    <span>{guide.desc}</span>
                    <em>Open guide</em>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </main>
      </div>
    </PublicShell>
  );
}
