import { PreviewStars } from "@/components/widget-editor/previews/PreviewStars";
import PropTypes from "prop-types";

export function FloatingTabPreview({ styles, behavior }) {
  const { starColor, primaryColor } = styles;
  const isRight = true;

  return (
    <div
      style={{
        position: "relative",
        height: 110,
        backgroundColor: "#f6f6f7",
        borderRadius: 6,
        border: "1px dashed #d0d0d0",
        overflow: "hidden",
      }}
    >
      <span
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: 11,
          color: "#bbb",
          whiteSpace: "nowrap",
        }}
      >
        Storefront page
      </span>

      <div
        style={{
          position: "absolute",
          top: "50%",
          [isRight ? "right" : "left"]: 0,
          transform: "translateY(-50%)",
          backgroundColor: primaryColor,
          color: "#fff",
          padding: "8px 10px",
          borderRadius: isRight ? "6px 0 0 6px" : "0 6px 6px 0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 3,
          cursor: "default",
        }}
      >
        <PreviewStars rating={5} color={starColor} size={10} />
        <span style={{ fontSize: 10, whiteSpace: "nowrap" }}>{behavior.widgetTitle || "Reviews"}</span>
      </div>
    </div>
  );
}

FloatingTabPreview.propTypes = {
  styles: PropTypes.shape({
    starColor: PropTypes.string.isRequired,
    primaryColor: PropTypes.string.isRequired,
  }).isRequired,
  behavior: PropTypes.shape({
    widgetTitle: PropTypes.string,
    positionVertical: PropTypes.string,
    showOn: PropTypes.string,
    showProductReviews: PropTypes.bool,
    reviewsPerPage: PropTypes.number,
  }).isRequired,
};
