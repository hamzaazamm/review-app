import { FooterHelp, Link } from "@shopify/polaris";
import PropTypes from "prop-types";

export function AppFooterHelp({ links, prefix = "Need help?" }) {
  return (
    <FooterHelp>
      {prefix}{" "}
      {links.map((link, i) => (
        <span key={link.url}>
          <Link url={link.url} target="_blank">
            {link.label}
          </Link>
          {i < links.length - 1 && " · "}
        </span>
      ))}
    </FooterHelp>
  );
}

AppFooterHelp.propTypes = {
  links: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
    })
  ).isRequired,
  prefix: PropTypes.string,
};

