import { PreviewStars } from "@/components/widget-editor/previews/PreviewStars";
import PropTypes from "prop-types";

export function ReviewCounterPreview({ styles, behavior }) {
  const { starColor, textColor } = styles;
  const ratingFontSize = behavior.ratingFontSize ?? 28;
  const summaryFontSize = behavior.summaryFontSize ?? 14;
  const paddingVertical = behavior.paddingVertical ?? 16;
  const alignment = behavior.alignment ?? "center";

  return (
    <div style={{ textAlign: alignment, padding: `${paddingVertical}px 0` }}>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 4,
          justifyContent: alignment === "center" ? "center" : alignment === "right" ? "flex-end" : "flex-start",
          width: "100%",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: ratingFontSize * 0.9,
            height: ratingFontSize * 0.9,
            backgroundColor: starColor,
            borderRadius: "50%",
            flexShrink: 0,
          }}
        >
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
            <path d="M3 8.5L6.5 12L13 5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span style={{ color: textColor, fontSize: ratingFontSize, fontWeight: 700, lineHeight: 1 }}>4.8</span>
        <PreviewStars rating={5} color={starColor} size={ratingFontSize * 0.55} />
      </div>
      <p style={{ color: textColor, fontSize: summaryFontSize, margin: 0, opacity: 0.65 }}>
        4.8 out of 5 stars based on 1,247 reviews
      </p>
    </div>
  );
}

ReviewCounterPreview.propTypes = {
  styles: PropTypes.shape({
    starColor: PropTypes.string.isRequired,
    textColor: PropTypes.string.isRequired,
  }).isRequired,
  behavior: PropTypes.shape({
    ratingFontSize: PropTypes.number,
    summaryFontSize: PropTypes.number,
    paddingVertical: PropTypes.number,
    alignment: PropTypes.string,
    fontFamily: PropTypes.string,
  }).isRequired,
};
