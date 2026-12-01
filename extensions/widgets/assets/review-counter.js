(function () {
  var PROXY_BASE = "/apps/spark-reviews-widget";

  function bool(root, key, fallback) {
    if (!(key in root.dataset)) return fallback;
    return root.dataset[key] !== "false";
  }

  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char];
    });
  }

  function starSvg(fill, stroke) {
    return '<svg class="ra-star" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  }

  function halfStarSvg(id, starColor, emptyColor) {
    var fill = "url(#" + id + ")";
    return '<svg class="ra-star" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" x2="1" y1="0" y2="0"><stop offset="50%" stop-color="' + starColor + '"/><stop offset="50%" stop-color="' + emptyColor + '"/></linearGradient></defs><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="' + fill + '" stroke="' + fill + '" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  }

  function renderStars(rating, blockId, starColor, emptyColor) {
    var html = "";
    for (var index = 1; index <= 5; index += 1) {
      if (rating >= index) html += starSvg(starColor, starColor);
      else if (rating >= index - 0.5) html += halfStarSvg("ra-half-" + blockId + "-" + index, starColor, emptyColor);
      else html += starSvg(emptyColor, emptyColor);
    }
    return html;
  }

  function countLabel(count, format) {
    var label = count === 1 ? "review" : "reviews";
    var formatted = Number(count || 0).toLocaleString();
    if (format === "compact") return formatted;
    if (format === "based_on") return "Based on " + formatted + " " + label;
    return formatted + " " + label;
  }

  function scrollToReviews() {
    var target = document.querySelector(".spark-rw") || document.querySelector('[id^="spark-reviews-widget-"]');
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function initCounter(root) {
    if (!root || root.dataset.sparkInitialized === "true") return;
    root.dataset.sparkInitialized = "true";

    var shop = root.dataset.shop;
    var blockId = root.dataset.blockId || root.id.replace("ra-review-counter-", "");
    var starColor = root.dataset.starColor || "#f5a623";
    var emptyColor = root.dataset.emptyStarColor || "#d8dde3";
    var visibilityMode = root.dataset.visibilityMode || "always";
    var countFormat = root.dataset.countFormat || "based_on";
    var emptyStateText = root.dataset.emptyStateText || "No reviews yet.";
    var clickBehavior = root.dataset.clickBehavior || "none";
    var config = {
      showRatingNumber: bool(root, "showRatingNumber", true),
      showStars: bool(root, "showStars", true),
      showReviewCount: bool(root, "showReviewCount", true),
      showSummaryText: bool(root, "showSummaryText", true),
      showCheckIcon: bool(root, "showCheckIcon", true),
    };
    var els = {
      loading: root.querySelector("[data-loading]"),
      content: root.querySelector("[data-content]"),
      error: root.querySelector("[data-error]"),
      empty: root.querySelector("[data-empty]"),
      check: root.querySelector("[data-check-icon]"),
      average: root.querySelector("[data-average-rating]"),
      stars: root.querySelector("[data-stars]"),
      count: root.querySelector("[data-count]"),
      summary: root.querySelector("[data-summary]"),
    };

    function setState(state) {
      if (els.loading) els.loading.hidden = state !== "loading";
      if (els.content) els.content.hidden = state !== "content";
      if (els.empty) els.empty.hidden = state !== "empty";
      if (els.error) els.error.hidden = state !== "error";
    }

    function renderStats(payload) {
      var rating = Number(payload.averageRating || 0);
      var count = Number(payload.totalCount || 0);

      if (!count) {
        if (visibilityMode === "hide_when_no_reviews") {
          root.hidden = true;
          return;
        }
        if (els.empty) els.empty.textContent = emptyStateText;
        setState("empty");
        return;
      }

      if (els.check) els.check.hidden = !config.showCheckIcon;
      if (els.average) {
        els.average.hidden = !config.showRatingNumber;
        els.average.textContent = rating.toFixed(1);
      }
      if (els.stars) {
        els.stars.hidden = !config.showStars;
        els.stars.innerHTML = renderStars(rating, blockId, starColor, emptyColor);
      }
      if (els.count) {
        els.count.hidden = !config.showReviewCount;
        els.count.textContent = countLabel(count, countFormat);
      }
      if (els.summary) {
        els.summary.hidden = !config.showSummaryText;
        els.summary.innerHTML = escapeHtml(rating.toFixed(1)) + " out of 5 stars " + escapeHtml(countLabel(count, "based_on").toLowerCase());
      }
      setState("content");
    }

    if (!shop) {
      setState("error");
      return;
    }

    if (clickBehavior === "scroll_to_reviews" && els.content) {
      els.content.addEventListener("click", scrollToReviews);
    }

    setState("loading");
    fetch(PROXY_BASE + "?type=stats&shop=" + encodeURIComponent(shop))
      .then(function (response) {
        if (!response.ok) throw new Error("Network error: " + response.status);
        return response.json();
      })
      .then(renderStats)
      .catch(function (error) {
        console.error("[ReviewCounter] Error:", error);
        setState("error");
      });
  }

  document.querySelectorAll(".ra-review-counter").forEach(initCounter);
})();
