import { buildStarRatingHtml } from "./star-rating";
import { buildReviewCounterHtml } from "./review-counter";
import { buildWriteAReviewHtml } from "./write-a-review";
import { buildReviewsWidgetHtml } from "./reviews-widget";
import { buildFloatingTabHtml } from "./floating-tab";

export {
  buildStarRatingHtml,
  buildReviewCounterHtml,
  buildWriteAReviewHtml,
  buildReviewsWidgetHtml,
  buildFloatingTabHtml,
};

const BUILDERS = {
  "star-rating": buildStarRatingHtml,
  "review-counter": buildReviewCounterHtml,
  "write-a-review": buildWriteAReviewHtml,
  "reviews-widget": buildReviewsWidgetHtml,
  "floating-review-tab": buildFloatingTabHtml,
};

export function buildPreviewHtml(handle, styles, behavior, options = {}) {
  const fn = BUILDERS[handle];
  if (!fn) return "<html><body style='font-family:sans-serif;padding:20px;color:#666'>No preview available.</body></html>";
  return fn(styles, behavior, options);
}
