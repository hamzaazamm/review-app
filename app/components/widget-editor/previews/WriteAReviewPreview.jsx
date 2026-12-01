import { PreviewStars } from "@/components/widget-editor/previews/PreviewStars";
import PropTypes from "prop-types";

export function WriteAReviewPreview({ styles, behavior }) {
  const { primaryColor, textColor, bgColor, borderColor, borderRadius } = styles;

  const inputStyle = {
    height: 28,
    border: `1px solid ${borderColor}`,
    borderRadius: 4,
    backgroundColor: bgColor,
    width: "100%",
    boxSizing: "border-box",
  };

  const labelStyle = { color: textColor, fontSize: 11, margin: "0 0 4px", opacity: 0.65 };

  return (
    <div style={{ backgroundColor: bgColor, border: `1px solid ${borderColor}`, borderRadius, padding: 16 }}>
      <p style={{ color: textColor, fontSize: 14, fontWeight: 600, margin: "0 0 12px" }}>
        Write a Review
      </p>

      <div style={{ marginBottom: 10 }}>
        <p style={labelStyle}>Your rating</p>
        <PreviewStars rating={0} color={primaryColor} size={22} />
      </div>

      <div style={{ marginBottom: 8 }}>
        <p style={labelStyle}>Name</p>
        <div style={inputStyle} />
      </div>

      {behavior.requireTitle && (
        <div style={{ marginBottom: 8 }}>
          <p style={labelStyle}>Review title</p>
          <div style={inputStyle} />
        </div>
      )}

      <div style={{ marginBottom: 12 }}>
        <p style={labelStyle}>Comment</p>
        <div style={{ ...inputStyle, height: 52 }} />
      </div>

      <span
        style={{
          display: "inline-block",
          padding: "7px 20px",
          backgroundColor: primaryColor,
          color: "#fff",
          borderRadius: 4,
          fontSize: 12,
          cursor: "default",
        }}
      >
        {behavior.buttonText || "Write a Review"}
      </span>
    </div>
  );
}

WriteAReviewPreview.propTypes = {
  styles: PropTypes.shape({
    primaryColor: PropTypes.string.isRequired,
    textColor: PropTypes.string.isRequired,
    bgColor: PropTypes.string.isRequired,
    borderColor: PropTypes.string.isRequired,
    borderRadius: PropTypes.number.isRequired,
  }).isRequired,
  behavior: PropTypes.shape({
    buttonText: PropTypes.string,
    requireTitle: PropTypes.bool,
  }).isRequired,
};
