import { StarRating } from "@/components/common";
import { BRANDING_DEFAULTS } from "@/utils/constants/branding";
import PropTypes from "prop-types";

export default function ProductRating({ avg, starColor }) {
  if (!avg) {
    return <StarRating rating={5} size="small" color={BRANDING_DEFAULTS.emptyStarColor} />;
  }
  return <StarRating rating={Math.round(parseFloat(avg))} size="small" color={starColor} />;
}

ProductRating.propTypes = {
  avg: PropTypes.number,
  starColor: PropTypes.string.isRequired,
};
