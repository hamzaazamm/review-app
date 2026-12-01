import { PublicFooter, PublicHeader } from "@/components/public/PublicLayout";
import { login } from "@/shopify.server";
import { APP_NAME } from "@/utils/constants/app";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import { Form, redirect, useLoaderData } from "react-router";
import styles from "./styles.module.css";

export const loader = async ({ request }) => {
  const url = new URL(request.url);
  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }
  return { showForm: Boolean(login) };
};

const FEATURES = [
  {
    icon: "\u2605",
    title: "Review widgets",
    body: "Show review lists, star badges, counters, write-review forms, and a floating reviews tab.",
  },
  {
    icon: "\u2709",
    title: "Review requests",
    body: "Send post-purchase review requests with configurable timing and branded email templates.",
  },
  {
    icon: "\u2713",
    title: "Publishing controls",
    body: "Auto-publish trusted reviews or manually approve every submission before it appears.",
  },
  {
    icon: "\u25C6",
    title: "Branding",
    body: "Set global colors and radius once, then override individual widgets when needed.",
  },
  {
    icon: "\u2197",
    title: "Analytics",
    body: "Track review volume, average rating, top products, sources, and moderation performance.",
  },
  {
    icon: "\u21E5",
    title: "Import and export",
    body: "Bring reviews from another platform or export your current filtered review set.",
  },
];

const WIDGETS = [
  "Reviews Widget",
  "Star Rating Badge",
  "Write a Review",
  "All Reviews Counter",
  "Floating Reviews Tab",
];

const WORKFLOW = [
  "Install Spark Reviews and open the app.",
  "Enable the app embed and add widgets to your theme.",
  "Collect reviews from storefront forms and request emails.",
  "Moderate, reply, and publish review content.",
  "Use analytics and widgets to improve storefront trust.",
];

export default function LandingPage() {
  const { showForm } = useLoaderData();

  return (
    <div className={styles.page}>
      <PublicHeader />

      <section className={styles.hero}>
        <div className={styles.heroStars}>{"\u2605\u2605\u2605\u2605\u2605"}</div>
        <p className={styles.eyebrow}>Shopify review app</p>
        <h1 className={styles.heroTitle}>Collect reviews, display trust, and grow sales.</h1>
        <p className={styles.heroSub}>
          {APP_NAME} gives merchants review widgets, request emails, moderation, branding, and analytics in one Shopify app.
        </p>
        <div className={styles.heroCtas}>
          <a href="/app" className={styles.btnPrimary}>Open app</a>
          <a href={PUBLIC_PATHS.docs} className={styles.btnSecondary}>View docs</a>
        </div>
      </section>

      <section className={styles.previewSection} aria-label="Review widget preview">
        <div className={styles.reviewPreview}>
          <div>
            <span className={styles.previewBadge}>Live storefront preview</span>
            <h2>Customer Reviews</h2>
            <div className={styles.ratingLine}>
              <span>{"\u2605\u2605\u2605\u2605\u2605"}</span>
              <strong>4.8 based on 124 reviews</strong>
            </div>
          </div>
          <div className={styles.reviewCard}>
            <div className={styles.reviewStars}>{"\u2605\u2605\u2605\u2605\u2605"}</div>
            <h3>Excellent product quality</h3>
            <p>The widget looks clean, loads quickly, and matches our store branding.</p>
          </div>
        </div>
      </section>

      <section id="features" className={styles.section}>
        <h2 className={styles.sectionTitle}>Built for review operations</h2>
        <p className={styles.sectionSub}>Everything a merchant needs before, during, and after collecting product reviews.</p>
        <div className={styles.featureGrid}>
          {FEATURES.map((feature) => (
            <article key={feature.title} className={styles.featureCard}>
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="widgets" className={styles.widgetSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Storefront widgets</h2>
          <p className={styles.sectionSub}>Pick the right display for each part of the storefront.</p>
        </div>
        <div className={styles.widgetGrid}>
          {WIDGETS.map((widget) => (
            <a key={widget} href={PUBLIC_PATHS.helpWidgets} className={styles.widgetCard}>
              <span>{"\u2605"}</span>
              <strong>{widget}</strong>
              <small>View setup guide</small>
            </a>
          ))}
        </div>
      </section>

      <section className={styles.workflowSection}>
        <h2 className={styles.sectionTitle}>Simple setup workflow</h2>
        <div className={styles.workflowGrid}>
          {WORKFLOW.map((step, index) => (
            <article key={step} className={styles.workflowCard}>
              <span>{index + 1}</span>
              <p>{step}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="pricing" className={styles.pricingSection}>
        <div>
          <p className={styles.eyebrowDark}>Pricing</p>
          <h2 className={styles.sectionTitle}>Starting at $1.99/mo — upgrade when you need Pro controls.</h2>
          <p className={styles.sectionSub}>Spark Pro is built for growing stores that need unlimited reviews, import/export, email automation, and advanced workflows.</p>
        </div>
        <a href={PUBLIC_PATHS.pricing} className={styles.btnPrimary}>View pricing</a>
      </section>

      {showForm && (
        <section className={styles.loginSection}>
          <div className={styles.loginCard}>
            <h2>Already installed?</h2>
            <p>Enter your store domain to open the {APP_NAME} dashboard.</p>
            <Form className={styles.form} method="post" action="/auth/login">
              <label>
                Shop domain
                <input type="text" name="shop" placeholder="my-store.myshopify.com" autoComplete="off" />
              </label>
              <button type="submit">Open dashboard</button>
            </Form>
          </div>
        </section>
      )}

      <section className={styles.finalCta}>
        <h2>Need help choosing where to start?</h2>
        <p>Read the setup docs or contact support with your store URL.</p>
        <div className={styles.heroCtas}>
          <a href={PUBLIC_PATHS.docs} className={styles.btnPrimary}>Open docs</a>
          <a href={PUBLIC_PATHS.contact} className={styles.btnSecondaryDark}>Contact support</a>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
