import { PreviewStars } from "@/components/widget-editor/previews/PreviewStars";
import PropTypes from "prop-types";

const MOCK_REVIEWS = [
  {
    name: "Sarah M.",
    rating: 5,
    date: "Mar 12, 2025",
    comment: "Absolutely love this product! Quality exceeded my expectations and shipping was fast.",
  },
  {
    name: "James K.",
    rating: 4,
    date: "Feb 28, 2025",
    comment: "Great value for money. Would definitely recommend to friends and family.",
  },
];

export function ReviewsWidgetPreview({ styles, behavior }) {
  const { starColor, primaryColor, textColor, bgColor, borderColor, borderRadius } = styles;
  const fontFamily = behavior.fontFamily && behavior.fontFamily !== "inherit" ? behavior.fontFamily : undefined;

  return (
    <div style={{ backgroundColor: bgColor, border: `1px solid ${borderColor}`, borderRadius, padding: 16, fontFamily }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <PreviewStars rating={5} color={starColor} size={16} />
        <span style={{ color: textColor, fontSize: 13, fontWeight: 600 }}>4.8 out of 5</span>
        <span style={{ color: textColor, fontSize: 12, opacity: 0.5 }}>· 124 reviews</span>
      </div>

      {MOCK_REVIEWS.map((r, i) => (
        <div key={i} style={{ borderTop: `1px solid ${borderColor}`, paddingTop: 10, marginTop: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <span style={{ color: textColor, fontSize: 12, fontWeight: 600 }}>{r.name}</span>
            {behavior.showDates && (
              <span style={{ color: textColor, fontSize: 11, opacity: 0.5 }}>{r.date}</span>
            )}
          </div>
          <PreviewStars rating={r.rating} color={starColor} size={12} />
          <p style={{ color: textColor, fontSize: 12, margin: "4px 0 0", lineHeight: 1.4, opacity: 0.8 }}>
            {r.comment}
          </p>
        </div>
      ))}

      <div style={{ textAlign: "center", marginTop: 14 }}>
        <span
          style={{
            display: "inline-block",
            padding: "6px 16px",
            backgroundColor: primaryColor,
            color: "#fff",
            borderRadius: 4,
            fontSize: 12,
            cursor: "default",
          }}
        >
          Load more reviews
        </span>
      </div>
    </div>
  );
}

ReviewsWidgetPreview.propTypes = {
  styles: PropTypes.shape({
    starColor: PropTypes.string.isRequired,
    primaryColor: PropTypes.string.isRequired,
    textColor: PropTypes.string.isRequired,
    bgColor: PropTypes.string.isRequired,
    borderColor: PropTypes.string.isRequired,
    borderRadius: PropTypes.number.isRequired,
  }).isRequired,
  behavior: PropTypes.shape({
    fontFamily: PropTypes.string,
    showDates: PropTypes.bool,
    showVerified: PropTypes.bool,
    reviewsPerPage: PropTypes.number,
  }).isRequired,
};
