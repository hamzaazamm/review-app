import { APP_HANDLE } from "@/utils/constants/app";

export const EMBED_UUID = "2c402feafb9a063a2389623bc95f2704";
export const THEME_EXTENSION_HANDLE = "spark-reviews-widgets";
export const DEV_APP_HANDLE = "spark-reviews-dev";
export const REVIEW_APP_HANDLE = "review-app";

export const APP_NAME_HANDLE = APP_HANDLE;
export const APP_BLOCK_APP_HANDLES = [
  APP_NAME_HANDLE,
  THEME_EXTENSION_HANDLE,
  DEV_APP_HANDLE,
  REVIEW_APP_HANDLE,
];

export const WIDGETS = [
  {
    handle: "reviews-widget",
    title: "Reviews Widget",
    description:
      "Display all reviews for a product in a rich listing with star ratings, reviewer names, and photos.",
    type: "block",
    image: "/images/reviews-widget.svg",
  },
  {
    handle: "star-rating",
    title: "Star Rating Badge",
    description:
      "Show the average star rating and total review count inline anywhere on your product page.",
    type: "block",
    image: "/images/star-rating.svg",
  },
  {
    handle: "write-a-review",
    title: "Write a Review",
    description:
      "A submission form that lets customers rate and review a product directly on the storefront.",
    type: "block",
    image: "/images/write-a-review.svg",
  },
  {
    handle: "floating-review-tab",
    title: "Floating Reviews Tab",
    description:
      "A persistent floating tab shown on every storefront page, letting customers browse reviews at any time.",
    type: "embed",
    image: "/images/floating-review-tab.svg",
  },
  {
    handle: "review-counter",
    title: "All Reviews Counter",
    description:
      "Display the total review count across all products - great for social proof on your homepage.",
    type: "block",
    image: "/images/review-counter.svg",
  },
];

