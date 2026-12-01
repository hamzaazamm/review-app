import { Banner } from "@shopify/polaris";
import PropTypes from "prop-types";

export function EmbedMissingBanner({ embedDeepLink }) {
  return (
    <Banner
      title="App embed missing from live theme"
      tone="warning"
      action={{ content: "Enable app embed ↗", url: embedDeepLink, external: true }}
    >
      <p>
        The Floating Reviews Tab won&apos;t appear on your storefront until the app embed is
        enabled. Click the button above and then Save in the theme editor.
      </p>
    </Banner>
  );
}

EmbedMissingBanner.propTypes = {
  embedDeepLink: PropTypes.string.isRequired,
};
