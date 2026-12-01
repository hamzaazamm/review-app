import { PreviewStars } from "@/components/widget-editor/previews/PreviewStars";
import PropTypes from "prop-types";

export function StarRatingPreview({ styles, behavior }) {
  const { starColor, textColor } = styles;
  const starSize = behavior.starSize ?? 18;
  const countSize = behavior.countSize ?? 13;

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <PreviewStars rating={4} color={starColor} size={starSize} />
      <span style={{ color: textColor, fontSize: starSize - 4, fontWeight: 600 }}>4.8</span>
      {behavior.showCount && (
        <span style={{ color: textColor, fontSize: countSize, opacity: 0.6 }}>(124 reviews)</span>
      )}
    </div>
  );
}

StarRatingPreview.propTypes = {
  styles: PropTypes.shape({
    starColor: PropTypes.string.isRequired,
    textColor: PropTypes.string.isRequired,
  }).isRequired,
  behavior: PropTypes.shape({
    starSize: PropTypes.number,
    countSize: PropTypes.number,
    showCount: PropTypes.bool,
  }).isRequired,
};
