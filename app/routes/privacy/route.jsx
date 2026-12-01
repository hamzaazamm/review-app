import { PublicHero, PublicShell } from "@/components/public/PublicLayout";
import { APP_NAME, SUPPORT_EMAIL } from "@/utils/constants/app";
import styles from "./styles.module.css";

const LAST_UPDATED = "May 11, 2026";

const SECTIONS = [
  {
    title: "Overview",
    body: `SwiftNine operates the ${APP_NAME} Shopify app. This policy explains how we collect, use, and protect information when merchants install and use the app.`,
  },
  {
    title: "Data we collect",
    items: [
      "Shop data such as store domain, shop name, plan status, and app settings.",
      "Review data such as reviewer name, email, rating, title, body, photos, and video URL.",
      "Order references used to identify verified buyers and queue review request emails.",
      "Email configuration needed to send review request messages.",
      "Shopify OAuth sessions required for authenticated admin access.",
    ],
  },
  {
    title: "How we use data",
    items: [
      "Collecting, moderating, and displaying product reviews.",
      "Sending review request emails through configured email settings.",
      "Generating private merchant analytics inside the app.",
      "Syncing storefront widget settings and review metafields.",
      "Helping merchants troubleshoot support requests.",
    ],
  },
  {
    title: "Data sharing",
    body: "We do not sell customer or merchant data. We share data only with Shopify, infrastructure providers, or legal authorities when required.",
  },
  {
    title: "Retention and deletion",
    body: "Data is retained while the app is installed. Uninstall and privacy webhooks are handled according to Shopify requirements.",
  },
  {
    title: "Storefront display",
    body: "Storefront widgets only render display-safe review content. Private email addresses and admin-only metadata are not exposed to storefront visitors.",
  },
  {
    title: "Contact",
    body: `For privacy questions or data requests, email ${SUPPORT_EMAIL}. We aim to respond within 30 days.`,
  },
];

export default function PrivacyPage() {
  return (
    <PublicShell>
      <PublicHero eyebrow="Privacy" title="Privacy Policy">
        Last updated: {LAST_UPDATED}
      </PublicHero>

      <main className={styles.main}>
        {SECTIONS.map((section) => (
          <section key={section.title} className={styles.section}>
            <h2>{section.title}</h2>
            {section.body && <p>{section.body}</p>}
            {section.items && (
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </main>
    </PublicShell>
  );
}
