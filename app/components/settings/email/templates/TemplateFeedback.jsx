import { Banner } from "@shopify/polaris";
import PropTypes from "prop-types";

export default function TemplateFeedback({ activeType, result }) {
  return (
    <>
      {result?.intent === "save_template" && result?.type === activeType && result?.success && (
        <Banner tone="success">Template saved and set as active.</Banner>
      )}
      {result?.intent === "send_template_sample" && result?.success && (
        <Banner tone="success">
          Sample email sent{result.toEmail ? ` to ${result.toEmail}` : ""}.
        </Banner>
      )}
      {result?.error && (
        <Banner tone="critical">{result.error}</Banner>
      )}
    </>
  );
}

TemplateFeedback.propTypes = {
  activeType: PropTypes.string.isRequired,
  result: PropTypes.shape({
    intent: PropTypes.string,
    success: PropTypes.bool,
    error: PropTypes.string,
    type: PropTypes.string,
    toEmail: PropTypes.string,
  }),
};
