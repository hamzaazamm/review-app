(function () {
  var PROXY_BASE = "/apps/spark-reviews-widget";

  function clampStarCount(value) {
    var parsed = parseInt(value, 10);
    return Number.isNaN(parsed) ? 5 : Math.min(Math.max(parsed, 1), 5);
  }

  function formatCount(count, config) {
    if (count === 0 && config.emptyStateText) return config.emptyStateText;
    if (config.countFormat === "parentheses") return "(" + count + ")";
    if (config.countFormat === "compact") return String(count);
    return count + (count === 1 ? " review" : " reviews");
  }

  function getReviewsWidgetTarget(productId) {
    var safeProductId = window.CSS && window.CSS.escape ? window.CSS.escape(productId) : productId;
    return (
      document.querySelector('.spark-rw[data-product-id="' + safeProductId + '"]') ||
      document.querySelector(".spark-rw")
    );
  }

  function attachClickBehavior(root, config) {
    if (config.clickBehavior !== "scroll_to_reviews") return;

    root.setAttribute("role", "button");
    root.setAttribute("tabindex", "0");

    function scrollToReviews() {
      var target = getReviewsWidgetTarget(root.dataset.productId || "");
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    root.addEventListener("click", scrollToReviews);
    root.addEventListener("keydown", function (event) {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      scrollToReviews();
    });
  }

  function initBadge(root) {
    if (!root || root.dataset.sparkInitialized === "true") return;
    root.dataset.sparkInitialized = "true";

    var productId = root.dataset.productId;
    var shop = root.dataset.shop;
    if (!productId || !shop) return;

    var config = {
      visibilityMode: root.dataset.visibilityMode || "hide_when_no_reviews",
      starCount: root.dataset.starCount || "5",
      showRatingValue: root.dataset.showRatingValue !== "false",
      showCount: root.dataset.showCount !== "false",
      countFormat: root.dataset.countFormat || "short",
      emptyStateText: root.dataset.emptyStateText || "No reviews yet",
      clickBehavior: root.dataset.clickBehavior || "none",
    };

    attachClickBehavior(root, config);

    function render(stats) {
      var totalCount = Number(stats && stats.totalCount ? stats.totalCount : 0);
      if (totalCount === 0 && config.visibilityMode === "hide_when_no_reviews") return;

      var averageRating = Number.parseFloat(stats && stats.averageRating ? stats.averageRating : 0) || 0;
      var fillWidth = Math.max(0, Math.min(100, (averageRating / 5) * 100));
      var stars = "&#9733;".repeat(clampStarCount(config.starCount));

      root.querySelector(".rr-stars-filled").style.width = fillWidth + "%";
      root.querySelector(".rr-stars-filled").innerHTML = stars;
      root.querySelector(".rr-stars-empty").innerHTML = stars;

      var rating = root.querySelector(".rr-rating");
      if (config.showRatingValue) {
        rating.textContent = averageRating.toFixed(1);
        rating.style.display = "";
      } else {
        rating.style.display = "none";
      }

      var count = root.querySelector(".rr-count");
      if (config.showCount) {
        count.textContent = formatCount(totalCount, config);
        count.style.display = "";
      } else {
        count.style.display = "none";
      }

      root.setAttribute(
        "aria-label",
        averageRating.toFixed(1) + " out of 5 stars from " + totalCount + " reviews",
      );
      root.setAttribute("data-loaded", "true");
    }

    fetch(
      PROXY_BASE +
        "?type=stats&shop=" +
        encodeURIComponent(shop) +
        "&product_id=" +
        encodeURIComponent(productId),
    )
      .then(function (response) {
        return response.json();
      })
      .then(function (stats) {
        render(!stats || stats.error ? null : stats);
      })
      .catch(function () {});
  }

  document.querySelectorAll(".rr-star-badge").forEach(initBadge);
})();
