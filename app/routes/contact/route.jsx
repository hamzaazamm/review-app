import { PublicHero, PublicShell } from "@/components/public/PublicLayout";
import { SUPPORT_EMAIL } from "@/utils/constants/app";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import styles from "./styles.module.css";

const SELF_HELP = [
  {
    title: "Widget setup guide",
    body: "Step-by-step instructions for adding review widgets to your storefront.",
    href: PUBLIC_PATHS.helpWidgets,
  },
  {
    title: "Documentation",
    body: "Browse setup, widgets, review collection, moderation, and account guides.",
    href: PUBLIC_PATHS.docs,
  },
];

export default function ContactPage() {
  return (
    <PublicShell>
      <PublicHero eyebrow="Support" title="Contact Spark Reviews support.">
        Send us your store URL and a short description of the issue. We will help you get unstuck.
      </PublicHero>

      <main className={styles.main}>
        <section className={styles.contactGrid}>
          <article className={styles.contactCard}>
            <div className={styles.contactIcon}>{"\u2709"}</div>
            <h2>Email support</h2>
            <p>
              Include your Shopify store domain, what you expected, what happened, and screenshots if the issue is visual.
            </p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className={styles.emailBtn}>
              {SUPPORT_EMAIL}
            </a>
            <small>Typical response: within one business day.</small>
          </article>

          <article className={styles.infoCard}>
            <h2>Before you email</h2>
            <ul>
              <li>Check that the Spark Reviews app embed is enabled.</li>
              <li>Confirm you are editing the active Shopify theme.</li>
              <li>Refresh the storefront after saving widget or branding settings.</li>
              <li>Include the product URL if the issue is product-specific.</li>
            </ul>
          </article>
        </section>

        <section>
          <h2 className={styles.sectionTitle}>Self-service guides</h2>
          <div className={styles.selfHelpGrid}>
            {SELF_HELP.map((item) => (
              <a key={item.href} href={item.href} className={styles.selfHelpCard}>
                <strong>{item.title}</strong>
                <span>{item.body}</span>
              </a>
            ))}
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
