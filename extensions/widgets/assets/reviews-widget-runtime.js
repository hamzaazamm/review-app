(function () {
  document.querySelectorAll(".spark-rw").forEach(function (root) {
    if (!root || root.dataset.sparkInitialized === "true") return;
    root.dataset.sparkInitialized = "true";

    // Config
    var PROXY_URL = "/apps/spark-reviews-widget";
    var shop = root.dataset.shop;
    var productId = root.dataset.productId;
    var limit = parseInt(root.dataset.limit, 10) || 10;
    var cardStyle = root.dataset.cardStyle || "cards";
    var emptyMessage = root.dataset.emptyMessage || "No reviews yet.";

    var state = {
      page: 1,
      sort: root.dataset.defaultSort || "newest",
      rating: root.dataset.defaultRatingFilter || "",
      search: "",
    };

    var searchTimer = null;

    function bool(key) {
      return root.dataset[key] !== "false";
    }

    var display = {
      showRatingSummary: bool("showRatingSummary"),
      showRatingBreakdown: bool("showRatingBreakdown"),
      showPagination: bool("showPagination"),
      showReviewerName: bool("showReviewerName"),
      showReviewTitle: bool("showReviewTitle"),
      showReviewBody: bool("showReviewBody"),
      showDates: bool("showDates"),
      showVerified: bool("showVerified"),
      showImages: bool("showImages"),
      showPublicReply: bool("showPublicReply"),
      showProductBadge: bool("showProductBadge"),
    };

    // DOM refs
    var els = {
      loading: root.querySelector("[data-loading]"),
      error: root.querySelector("[data-error]"),
      empty: root.querySelector("[data-empty]"),
      reviews: root.querySelector("[data-reviews]"),
      pagination: root.querySelector("[data-pagination]"),
      average: root.querySelector("[data-average-rating]"),
      total: root.querySelector("[data-total-reviews]"),
      summaryStars: root.querySelector("[data-summary-stars]"),
      summaryStarsBox: root.querySelector("[data-summary-stars-box]"),
      breakdown: root.querySelector("[data-breakdown]"),
      search: root.querySelector("[data-search]"),
      ratingFilter: root.querySelector("[data-rating-filter]"),
      sort: root.querySelector("[data-sort]"),
      carouselPrev: root.querySelector("[data-carousel-prev]"),
      carouselNext: root.querySelector("[data-carousel-next]"),
    };

    if (els.carouselPrev) els.carouselPrev.hidden = true;
    if (els.carouselNext) els.carouselNext.hidden = true;

    // Helpers
    function escapeHtml(value) {
      return value
        ? String(value).replace(/[&<>"']/g, function (char) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char];
          })
        : "";
    }

    function renderStars(rating, size) {
      var html = "";
      var filled = Math.round(Number(rating) || 0);
      for (var i = 1; i <= 5; i++) {
        html += '<span style="color:' + (i <= filled ? "var(--spark-rw-star,#f5a623)" : "#d1d5db") +
          ";font-size:" + (size || 18) + 'px;line-height:1;">&#9733;</span>';
      }
      return html;
    }

    function formatDate(dateStr) {
      return dateStr
        ? new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
        : "";
    }

    function safeExternalUrl(url) {
      try {
        var parsed = new URL(url, window.location.origin);
        return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : "";
      } catch (error) {
        return "";
      }
    }

    // Loading state
    function setLoading(isLoading) {
      if (els.loading) els.loading.hidden = !isLoading;
      if (els.error) els.error.hidden = true;
      if (els.empty) els.empty.hidden = true;
    }

    // Summary and breakdown
    function renderSummary(stats) {
      var avgRating = stats.averageRating || 0;
      var totalCount = stats.totalCount || 0;

      if (els.average) els.average.textContent = avgRating.toFixed(1);
      if (els.summaryStars) els.summaryStars.innerHTML = renderStars(avgRating, 18);
      if (els.summaryStarsBox) els.summaryStarsBox.innerHTML = renderStars(avgRating, 15);
      if (els.total) els.total.textContent = "Based on " + totalCount + " " + (totalCount === 1 ? "review" : "reviews");

      if (!els.breakdown) return;

      var countByRating = {};
      (stats.breakdown || []).forEach(function (row) {
        countByRating[row.rating] = row.count || 0;
      });

      var html = "";
      for (var stars = 5; stars >= 1; stars--) {
        var count = countByRating[stars] || 0;
        var pct = totalCount ? Math.round((count / totalCount) * 100) : 0;
        html +=
          '<div class="spark-rw__breakdown-row">' +
            "<span>" + stars + " &#9733;</span>" +
            '<div class="spark-rw__breakdown-track">' +
              '<div class="spark-rw__breakdown-fill" style="width:' + pct + '%"></div>' +
            "</div>" +
            "<span>" + count + "</span>" +
          "</div>";
      }
      els.breakdown.innerHTML = html;
    }

    // Review card
    function renderCard(review) {
      var verified = display.showVerified && review.isVerifiedBuyer
        ? '<span class="spark-rw__verified">Verified Review</span>' : "";
      var productBadge = display.showProductBadge && review.productTitle
        ? '<span class="spark-rw__product">' + escapeHtml(review.productTitle) + "</span>" : "";

      var images = "";
      var mediaUrls = review.mediaUrls || [];
      if (display.showImages && mediaUrls.length) {
        images = '<div class="spark-rw__media">' +
          mediaUrls.map(function (url) {
            return '<img src="' + escapeHtml(url) + '" alt="Review image" loading="lazy">';
          }).join("") +
          "</div>";
      }

      var reply = display.showPublicReply && review.publicReply
        ? '<div class="spark-rw__reply"><strong>Store reply</strong><p>' + escapeHtml(review.publicReply) + "</p></div>"
        : "";
      var videoUrl = review.url ? safeExternalUrl(review.url) : "";
      var video = videoUrl
        ? '<a class="spark-rw__video" href="' + escapeHtml(videoUrl) + '" target="_blank" rel="noopener noreferrer">Watch video</a>'
        : "";

      return '<article class="spark-rw__card spark-rw__card--' + cardStyle + '">' +
        '<div class="spark-rw__card-stars">' + renderStars(review.rating, 18) + "</div>" +
        '<div class="spark-rw__card-meta">' +
          (display.showReviewerName ? "<strong>" + escapeHtml(review.name || "Anonymous") + "</strong>" : "") +
          verified +
        "</div>" +
        '<div class="spark-rw__card-submeta">' +
          (display.showDates ? "<span>" + formatDate(review.createdAt) + "</span>" : "") +
          productBadge +
        "</div>" +
        (display.showReviewTitle && review.title ? "<h3>" + escapeHtml(review.title) + "</h3>" : "") +
        (display.showReviewBody && review.comment ? "<p>" + escapeHtml(review.comment) + "</p>" : "") +
        images + video + reply +
        "</article>";
    }

    // Pagination
    function renderPagination(currentPage, totalPages) {
      if (!els.pagination || !display.showPagination || totalPages <= 1) {
        if (els.pagination) els.pagination.innerHTML = "";
        return;
      }

      var html = '<button class="spark-rw__page" data-page="' + (currentPage - 1) + '" ' +
        (currentPage <= 1 ? "disabled" : "") + ">&lsaquo;</button>";

      for (var i = 1; i <= totalPages; i++) {
        html += '<button class="spark-rw__page' + (i === currentPage ? " active" : "") +
          '" data-page="' + i + '">' + i + "</button>";
      }

      html += '<button class="spark-rw__page" data-page="' + (currentPage + 1) + '" ' +
        (currentPage >= totalPages ? "disabled" : "") + ">&rsaquo;</button>";

      els.pagination.innerHTML = html;
    }

    // Carousel controls
    function updateArrowVisibility() {
      if (!els.carouselPrev && !els.carouselNext) return;
      requestAnimationFrame(function () {
        var needsScroll = els.reviews && els.reviews.scrollWidth > els.reviews.clientWidth + 1;
        var scrollLeft = els.reviews ? els.reviews.scrollLeft : 0;
        var maxScroll = els.reviews ? els.reviews.scrollWidth - els.reviews.clientWidth : 0;
        var atStart = scrollLeft <= 1;
        var atEnd = scrollLeft >= maxScroll - 1;

        if (els.carouselPrev) {
          els.carouselPrev.hidden = !needsScroll;
          els.carouselPrev.disabled = !needsScroll || atStart;
        }
        if (els.carouselNext) {
          els.carouselNext.hidden = !needsScroll;
          els.carouselNext.disabled = !needsScroll || atEnd;
        }
      });
    }

    function resetCarouselScroll() {
      if (els.reviews) els.reviews.scrollTo({ left: 0, behavior: "auto" });
    }

    // Data fetching
    function fetchReviews() {
      setLoading(true);
      if (els.reviews) els.reviews.innerHTML = "";

      var params = new URLSearchParams({
        shop: shop,
        type: "reviews",
        status: "published",
        page: state.page,
        limit: limit,
        sort: state.sort,
      });
      if (productId) params.set("product_id", productId);
      if (state.rating) params.set("rating", state.rating);
      if (state.search) params.set("search", state.search);

      fetch(PROXY_URL + "?" + params.toString())
        .then(function (response) { return response.json(); })
        .then(function (data) {
          setLoading(false);
          var reviews = data.reviews || [];
          if (!reviews.length) {
            if (els.empty) {
              els.empty.textContent = emptyMessage;
              els.empty.hidden = false;
            }
            renderPagination(1, 1);
            resetCarouselScroll();
            updateArrowVisibility();
            return;
          }
          els.reviews.innerHTML = reviews.map(renderCard).join("");
          var pagination = data.pagination || {};
          renderPagination(pagination.page || 1, pagination.totalPages || 1);
          resetCarouselScroll();
          updateArrowVisibility();
        })
        .catch(function () {
          setLoading(false);
          if (els.error) els.error.hidden = false;
          updateArrowVisibility();
        });
    }

    function fetchStats() {
      var params = new URLSearchParams({ shop: shop, type: "stats" });
      if (productId) params.set("product_id", productId);
      fetch(PROXY_URL + "?" + params.toString())
        .then(function (response) { return response.json(); })
        .then(renderSummary)
        .catch(function () {});
    }

    // Event listeners
    if (els.search) {
      els.search.addEventListener("input", function (event) {
        window.clearTimeout(searchTimer);
        searchTimer = window.setTimeout(function () {
          state.search = event.target.value.trim();
          state.page = 1;
          fetchReviews();
        }, 300);
      });
    }

    if (els.ratingFilter) {
      els.ratingFilter.addEventListener("change", function (event) {
        state.rating = event.target.value;
        state.page = 1;
        fetchReviews();
      });
    }

    if (els.sort) {
      els.sort.addEventListener("change", function (event) {
        state.sort = event.target.value;
        state.page = 1;
        fetchReviews();
      });
    }

    if (els.pagination) {
      els.pagination.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-page]");
        if (!btn || btn.disabled) return;
        state.page = Math.max(1, parseInt(btn.dataset.page, 10) || 1);
        fetchReviews();
      });
    }

    if (els.carouselPrev) {
      els.carouselPrev.addEventListener("click", function () {
        if (els.carouselPrev.disabled || !els.reviews) return;
        els.reviews.scrollBy({ left: -els.reviews.clientWidth, behavior: "smooth" });
        window.setTimeout(updateArrowVisibility, 350);
      });
    }

    if (els.carouselNext) {
      els.carouselNext.addEventListener("click", function () {
        if (els.carouselNext.disabled || !els.reviews) return;
        els.reviews.scrollBy({ left: els.reviews.clientWidth, behavior: "smooth" });
        window.setTimeout(updateArrowVisibility, 350);
      });
    }

    if (els.reviews) {
      els.reviews.addEventListener("scroll", updateArrowVisibility, { passive: true });
    }

    // Boot
    fetchStats();
    fetchReviews();
  });
})();
