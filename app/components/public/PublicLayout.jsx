import { APP_NAME, APP_STORE_URL, SUPPORT_EMAIL } from "@/utils/constants/app";
import { PUBLIC_PATHS } from "@/utils/constants/paths";
import PropTypes from "prop-types";
import styles from "./PublicLayout.module.css";

const NAV_LINKS = [
  { label: "Home", href: PUBLIC_PATHS.home },
  { label: "Features", href: PUBLIC_PATHS.features },
  { label: "Widgets", href: PUBLIC_PATHS.widgets },
  { label: "Docs", href: PUBLIC_PATHS.docs },
  { label: "Pricing", href: PUBLIC_PATHS.pricing },
  { label: "Support", href: PUBLIC_PATHS.contact },
];

export function PublicHeader() {
  return (
    <header className={styles.header}>
      <a href={PUBLIC_PATHS.home} className={styles.logo}>
        <span className={styles.logoStar}>{"\u2605"}</span>
        <span className={styles.logoName}>{APP_NAME}</span>
      </a>
      <nav className={styles.nav} aria-label="Public navigation">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className={styles.navLink}>
            {link.label}
          </a>
        ))}
        <a href={APP_STORE_URL} target="_blank" rel="noreferrer" className={styles.navCta}>
          Get the app
        </a>
      </nav>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerLinks}>
        <a href={PUBLIC_PATHS.home} className={styles.footerLink}>Home</a>
        <a href={PUBLIC_PATHS.docs} className={styles.footerLink}>Docs</a>
        <a href={PUBLIC_PATHS.pricing} className={styles.footerLink}>Pricing</a>
        <a href={PUBLIC_PATHS.helpWidgets} className={styles.footerLink}>Widget guide</a>
        <a href={PUBLIC_PATHS.contact} className={styles.footerLink}>Support</a>
        <a href={PUBLIC_PATHS.privacy} className={styles.footerLink}>Privacy</a>
      </div>
      <div>&copy; {new Date().getFullYear()} SwiftNine - {APP_NAME}</div>
    </footer>
  );
}

export function PublicHero({ eyebrow, title, children }) {
  return (
    <section className={styles.hero}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h1 className={styles.heroTitle}>{title}</h1>
      {children && <p className={styles.heroSub}>{children}</p>}
    </section>
  );
}

export function PublicShell({ children }) {
  return (
    <div className={styles.page}>
      <PublicHeader />
      {children}
      <PublicFooter />
    </div>
  );
}

export function SupportCta({ title = "Still need help?", body }) {
  return (
    <section className={styles.support}>
      <h2>{title}</h2>
      <p>{body || "Send us your store URL and a short description of the issue. We will help you get set up."}</p>
      <a href={`mailto:${SUPPORT_EMAIL}`} className={styles.supportButton}>
        Email support
      </a>
    </section>
  );
}

PublicHero.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
};

PublicShell.propTypes = {
  children: PropTypes.node.isRequired,
};

SupportCta.propTypes = {
  title: PropTypes.string,
  body: PropTypes.string,
};
