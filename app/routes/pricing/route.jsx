import { PublicHero, PublicShell } from "@/components/public/PublicLayout";
import { APP_NAME } from "@/utils/constants/app";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import styles from "./styles.module.css";

const PLANS = [
  {
    name: "Spark Starter",
    price: "$1.99",
    period: "/ month",
    annual: "or $19.90/year and save 17%",
    description: "Everything you need to collect and display reviews on your storefront.",
    features: [
      "Up to 200 reviews",
      "Reviews widget",
      "Manual moderation",
      "Basic branding controls",
      "Email support",
    ],
    cta: "Get started",
    href: "/app",
  },
  {
    name: "Spark Pro",
    price: "$7.99",
    period: "/ month",
    annual: "or $79.90/year and save 17%",
    description: "Advanced controls for growing stores that need full automation and analytics.",
    features: [
      "Unlimited reviews",
      "Advanced widget styles",
      "Auto-publish & moderation rules",
      "Review request emails",
      "Import and export reviews",
      "Coupon rewards",
      "Analytics dashboard",
      "Priority support",
    ],
    cta: "Upgrade in app",
    href: "/app/plans",
    highlighted: true,
  },
];

export default function PricingPage() {
  return (
    <PublicShell>
      <PublicHero eyebrow="Pricing" title="Simple pricing for Shopify review growth.">
        Start at $1.99/mo, then upgrade to Spark Pro when your store needs advanced controls.
      </PublicHero>

      <main className={styles.main}>
        <section className={styles.planGrid}>
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`${styles.planCard} ${plan.highlighted ? styles.highlighted : ""}`}
            >
              <div>
                <h2>{plan.name}</h2>
                <p className={styles.description}>{plan.description}</p>
              </div>
              <div className={styles.priceRow}>
                <strong>{plan.price}</strong>
                <span>{plan.period}</span>
              </div>
              {plan.annual && <p className={styles.annual}>{plan.annual}</p>}
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a href={plan.href} className={styles.cta}>
                {plan.cta}
              </a>
            </article>
          ))}
        </section>

        <section className={styles.note}>
          <h2>Billing is handled by Shopify</h2>
          <p>
            {APP_NAME} uses Shopify managed pricing. Plan changes are reviewed and approved through Shopify&apos;s secure billing flow.
          </p>
          <a href={PUBLIC_PATHS.docs}>Read the docs</a>
        </section>
      </main>
    </PublicShell>
  );
}

