import { Banner, Text } from "@shopify/polaris";
import PropTypes from "prop-types";

WriteReviewBanner.propTypes = {
  embedDeepLink: PropTypes.string.isRequired,
};

export default function WriteReviewBanner({ embedDeepLink }) {
  return (
    <Banner
      title="Write a Review block is not added to your theme"
      tone="warning"
      action={{ content: "Add to theme", url: embedDeepLink, target: "_blank" }}
    >
      <Text variant="bodySm">
        Customers cannot submit reviews until the Write a Review block is added to your active theme.
        Click the button to open the Theme Editor and add it.
      </Text>
    </Banner>
  );
}
