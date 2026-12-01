import PropTypes from "prop-types";

export function StarRating({ rating, size = "medium", color }) {
  const filled = Math.round(Math.min(5, Math.max(0, rating)));
  const stars = Array.from({ length: 5 }, (_, i) => i < filled ? "\u2605" : "\u2606");
  return (
    <span
      aria-label={`${rating} out of 5 stars`}
      style={{
        fontSize: size === "small" ? 16 : size === "large" ? 22 : 18,
        color: color || undefined,
      }}
    >
      {stars.join("")}
    </span>
  );
}

StarRating.propTypes = {
  rating: PropTypes.number.isRequired,
  size: PropTypes.oneOf(["small", "medium", "large"]),
  color: PropTypes.string,
};
