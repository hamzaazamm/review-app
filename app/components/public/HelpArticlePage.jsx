import { PUBLIC_PATHS } from "@/utils/constants/paths";
import PropTypes from "prop-types";
import { PublicHero, PublicShell, SupportCta } from "./PublicLayout";
import styles from "./HelpArticlePage.module.css";

export function HelpArticlePage({
  eyebrow,
  title,
  description,
  audience,
  steps,
  issues,
  relatedGuides,
}) {
  return (
    <PublicShell>
      <PublicHero eyebrow={eyebrow} title={title}>
        {description}
      </PublicHero>

      <main className={styles.main}>
        {audience && (
          <section className={styles.audience}>
            <span>Who this is for</span>
            <p>{audience}</p>
          </section>
        )}

        <section className={styles.section}>
          <h2>Setup steps</h2>
          <div className={styles.steps}>
            {steps.map((step, index) => (
              <article key={step.title} className={styles.step}>
                <div className={styles.stepNumber}>{index + 1}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2>Common issues</h2>
          <div className={styles.issueGrid}>
            {issues.map((issue) => (
              <article key={issue.title} className={styles.issue}>
                <h3>{issue.title}</h3>
                <p>{issue.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2>Related guides</h2>
          <div className={styles.relatedGrid}>
            {relatedGuides.map((guide) => (
              <a key={guide.href} href={guide.href} className={styles.relatedCard}>
                <span>{guide.label}</span>
                <strong>Open guide</strong>
              </a>
            ))}
            <a href={PUBLIC_PATHS.docs} className={styles.relatedCard}>
              <span>Full documentation</span>
              <strong>Open docs</strong>
            </a>
          </div>
        </section>

        <SupportCta />
      </main>
    </PublicShell>
  );
}

const itemShape = PropTypes.shape({
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
});

HelpArticlePage.propTypes = {
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  audience: PropTypes.string,
  steps: PropTypes.arrayOf(itemShape).isRequired,
  issues: PropTypes.arrayOf(itemShape).isRequired,
  relatedGuides: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    }),
  ).isRequired,
};
