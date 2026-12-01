(function () {
  var root = document.getElementById("jm-review-widget");
  if (!root) return;
  var shop            = root.dataset.shop;
  var productId       = root.dataset.product;
  var starColor       = "var(--spark-tab-star, #f5a623)";
  var showDates       = root.dataset.showDates       !== "false";
  var showName        = root.dataset.showName        !== "false";
  var showDescription = root.dataset.showDescription !== "false";
  var showPublicReply = root.dataset.showPublicReply !== "false";
  var showImages      = root.dataset.showImages      !== "false";
  var showSearch      = root.dataset.showSearch      !== "false";
  var showFilters     = root.dataset.showFilters     !== "false";
  var showSort        = root.dataset.showSort        !== "false";
  var showPagination  = root.dataset.showPagination  !== "false";
  var showWriteBtn    = root.dataset.showWriteBtn    !== "false";
  var popupTheme      = root.dataset.popupTheme      || "default";
  var writeBtnText    = root.dataset.writeBtnText    || "Write a Store Review";
  var writeBtnPosition = root.dataset.writeBtnPosition || "bottom";
  var nameFontSize    = parseInt(root.dataset.nameFontSize)    || 15;
  var dateFontSize    = parseInt(root.dataset.dateFontSize)    || 12;
  var titleFontSize   = parseInt(root.dataset.titleFontSize)   || 14;
  var commentFontSize = parseInt(root.dataset.commentFontSize) || 13;
  var popupStarSize   = parseInt(root.dataset.popupStarSize)   || 14;
  var popupWidth      = parseInt(root.dataset.popupWidth)      || 540;

  var modalBox = document.getElementById("jm-modal-box");
  if (modalBox) modalBox.style.maxWidth = popupWidth + "px";
  var reviewsLoaded = false;
  var currentPage   = 1;
  var totalPages    = 1;
  var currentSort   = "newest";
  var ratingFilter  = 0;
  var searchQuery   = "";
  var searchTimer   = null;
  var PROXY_URL     = "/apps/spark-reviews-widget";
  var floatingBtn   = document.getElementById("jm-floating-btn");
  var modalOverlay  = document.getElementById("jm-modal-overlay");
  var closeBtn      = document.getElementById("jm-close-btn");
  var avgLabel      = document.getElementById("jm-avg-label");
  var btnStars      = document.getElementById("jm-btn-stars");

  function renderStars(rating, size) {
    size = size || 14;
    var html = "";
    var filled = Math.floor(rating);
    for (var i = 1; i <= 5; i++) {
      html += '<span style="color:' + (i <= filled ? starColor : "#d1d5db") + ";font-size:" + size + 'px;">&#9733;</span>';
    }
    return html;
  }

  function getInitials(name) {
    if (!name || name === "Anonymous") return "?";
    var parts = name.trim().split(" ");
    return parts.length === 1
      ? parts[0].charAt(0).toUpperCase()
      : (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  function formatDate(dateStr) {
    return dateStr
      ? new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
      : "";
  }

  function escapeHtml(text) {
    if (!text) return "";
    var el = document.createElement("div");
    el.textContent = text;
    return el.innerHTML;
  }

  function safeExternalUrl(url) {
    try {
      var parsed = new URL(url, window.location.origin);
      return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : "";
    } catch (error) {
      return "";
    }
  }

  function renderVideoLink(review) {
    var videoUrl = review && review.url ? safeExternalUrl(review.url) : "";
    return videoUrl
      ? '<a class="jm-review-video" href="' + escapeHtml(videoUrl) + '" target="_blank" rel="noopener noreferrer">Watch video</a>'
      : "";
  }

  function updateHeaderStats(avgRating, totalCount) {
    if (avgLabel) avgLabel.textContent = avgRating.toFixed(1);
    if (btnStars) {
      var filled = Math.round(avgRating);
      btnStars.querySelectorAll(".jm-star-icon").forEach(function (star, idx) {
        star.className = "jm-star-icon " + (idx < filled ? "filled" : "empty");
      });
    }
    var countLabel = document.getElementById("jm-count-label");
    if (countLabel) countLabel.textContent = "(" + totalCount + ")";
  }

  function normalizeBreakdown(breakdown) {
    if (Array.isArray(breakdown) && breakdown.length > 0 && "rating" in breakdown[0]) return breakdown;
    if (Array.isArray(breakdown)) return breakdown.map(function (v, i) { return { rating: i + 1, count: parseInt(v) || 0 }; });
    if (breakdown && typeof breakdown === "object") {
      return Object.entries(breakdown).map(function (entry) {
        return { rating: parseInt(entry[0]), count: parseInt(entry[1]) || 0 };
      });
    }
    return [];
  }

  function renderBreakdown(breakdown, totalCount) {
    var rows = normalizeBreakdown(breakdown);
    if (!rows.length || totalCount === 0) return '<div class="jm-no-reviews">No reviews yet</div>';

    var byRating = {};
    rows.forEach(function (r) { byRating[r.rating] = r.count || 0; });

    var html = '<div class="jm-rating-bars">';
    for (var stars = 5; stars >= 1; stars--) {
      var count = byRating[stars] || 0;
      var pct   = totalCount > 0 ? (count / totalCount * 100).toFixed(1) : "0.0";
      html += '<div class="jm-bar-row">' +
        '<div class="jm-bar-label">' + stars + ' &#9733;</div>' +
        '<div class="jm-bar-track-wrapper"><div class="jm-bar-track">' +
        '<div class="jm-bar-fill" style="width:0%;display:block;" data-width="' + pct + '"></div>' +
        '</div></div>' +
        '<div class="jm-bar-stats"><span class="jm-bar-count">(' + count + ')</span></div>' +
        '</div>';
    }
    html += "</div>";
    return html;
  }

  function animateBarFills(container) {
    [50, 150, 300].forEach(function (delay) {
      setTimeout(function () {
        container.querySelectorAll(".jm-bar-fill").forEach(function (bar) {
          bar.style.width = (bar.getAttribute("data-width") || "0") + "%";
        });
      }, delay);
    });
  }

  function renderReviews(reviews, isProductPage) {
    if (!reviews || reviews.length === 0) return '<div class="jm-no-reviews">No reviews found.</div>';

    if (popupTheme === "slider") {
      var slides = reviews.map(function (review) {
        var mediaUrls = review.mediaUrls || [];
        var images = "";
        if (showImages && mediaUrls.length > 0) {
          images = '<div class="jm-review-images">';
          mediaUrls.forEach(function (url) {
            images += '<img class="jm-review-img" src="' + escapeHtml(url) + '" alt="Review image" loading="lazy">';
          });
          images += "</div>";
        }
        var text    = showDescription && review.comment ? '<div class="jm-review-text" style="font-size:' + commentFontSize + 'px;">' + escapeHtml(review.comment) + "</div>" : "";
        var video   = renderVideoLink(review);
        var name    = showName ? '<div style="font-size:' + nameFontSize + 'px;font-weight:600;color:var(--spark-modal-text,#111827);margin-top:6px;">' + escapeHtml(review.name || "Anonymous") + "</div>" : "";
        var date    = showDates ? '<div style="font-size:' + dateFontSize + 'px;color:#9ca3af;">' + formatDate(review.createdAt) + "</div>" : "";
        var reply   = showPublicReply && review.publicReply ? '<div class="jm-reply-block"><div class="jm-reply-label">Response from the seller</div><div class="jm-reply-text">' + escapeHtml(review.publicReply) + "</div></div>" : "";
        return '<div class="jm-slider-card">' +
          '<div style="margin-bottom:6px;">' + renderStars(review.rating, popupStarSize) + "</div>" +
          (review.title ? '<div class="jm-review-title" style="font-size:' + titleFontSize + 'px;">' + escapeHtml(review.title) + "</div>" : "") +
          text + images + video + name + date + reply + "</div>";
      }).join("");
      return '<div class="jm-slider-container">' + slides + "</div>";
    }

    return reviews.map(function (review) {
      var mediaUrls    = review.mediaUrls || [];
      var productBadge = !isProductPage && review.productTitle ? '<div class="jm-product-badge">' + escapeHtml(review.productTitle) + "</div>" : "";
      var title        = review.title ? '<div class="jm-review-title" style="font-size:' + titleFontSize + 'px;">' + escapeHtml(review.title) + "</div>" : "";
      var text         = showDescription && review.comment ? '<div class="jm-review-text" style="font-size:' + commentFontSize + 'px;">' + escapeHtml(review.comment) + "</div>" : "";
      var video        = renderVideoLink(review);
      var reply        = showPublicReply && review.publicReply ? '<div class="jm-reply-block"><div class="jm-reply-label">Response from the seller</div><div class="jm-reply-text">' + escapeHtml(review.publicReply) + "</div></div>" : "";

      var images = "";
      if (showImages && mediaUrls.length > 0) {
        images = '<div class="jm-review-images">';
        mediaUrls.forEach(function (url) {
          images += '<img class="jm-review-img" src="' + escapeHtml(url) + '" alt="Review image" loading="lazy">';
        });
        images += "</div>";
      }

      if (popupTheme === "cards") {
        var meta    = showDates ? formatDate(review.createdAt) + " &bull; " + renderStars(review.rating, popupStarSize) : renderStars(review.rating, popupStarSize);
        var header  = showName
          ? '<div class="jm-reviewer"><div class="jm-avatar">' + getInitials(review.name) + '</div><div><div class="jm-reviewer-name">' + escapeHtml(review.name || "Anonymous") + '</div><div class="jm-review-meta">' + meta + "</div></div></div>"
          : showDates
          ? '<div class="jm-review-meta" style="margin-bottom:8px;">' + meta + "</div>"
          : '<div style="margin-bottom:6px;">' + renderStars(review.rating, popupStarSize) + "</div>";
        return '<div class="jm-review-card">' + header + productBadge + title + text + images + video + reply + "</div>";
      }

      if (popupTheme === "align") {
        var nameSpan = showName ? '<span style="font-size:' + nameFontSize + 'px;font-weight:600;color:var(--spark-modal-text,#111827);">' + escapeHtml(review.name || "Anonymous") + "</span>" : "";
        var dateSpan = showDates ? '<span style="font-size:' + dateFontSize + 'px;color:#9ca3af;">' + formatDate(review.createdAt) + "</span>" : "";
        return '<div class="jm-review-align">' +
          (nameSpan || dateSpan ? '<div class="jm-align-header">' + nameSpan + dateSpan + "</div>" : "") +
          '<div style="margin-bottom:4px;">' + renderStars(review.rating, popupStarSize) + "</div>" +
          productBadge + title + text + images + video + reply + "</div>";
      }

      // default theme
      var reviewer = "";
      if (showName) {
        var metaLine = showDates ? formatDate(review.createdAt) + " &bull; " + renderStars(review.rating, popupStarSize) : renderStars(review.rating, popupStarSize);
        reviewer = '<div class="jm-reviewer"><div class="jm-avatar">' + getInitials(review.name) + '</div><div><div class="jm-reviewer-name">' + escapeHtml(review.name || "Anonymous") + '</div><div class="jm-review-meta">' + metaLine + "</div></div></div>";
      } else if (showDates) {
        reviewer = '<div class="jm-review-meta" style="margin-bottom:8px;">' + formatDate(review.createdAt) + " &bull; " + renderStars(review.rating, popupStarSize) + "</div>";
      } else {
        reviewer = '<div style="margin-bottom:6px;">' + renderStars(review.rating, popupStarSize) + "</div>";
      }
      return '<div class="jm-review-item">' + reviewer + productBadge + title + text + images + video + reply + "</div>";
    }).join("");
  }

  function renderFilterOptions() {
    var html = '<div class="jm-filter-option' + (ratingFilter === 0 ? " selected" : "") + '" data-rating="0">' +
      '<input type="radio" name="jm-rating-filter" value="0"' + (ratingFilter === 0 ? " checked" : "") + '> All ratings</div>';
    for (var stars = 5; stars >= 1; stars--) {
      html += '<div class="jm-filter-option' + (ratingFilter === stars ? " selected" : "") + '" data-rating="' + stars + '">' +
        '<input type="radio" name="jm-rating-filter" value="' + stars + '"' + (ratingFilter === stars ? " checked" : "") + '> ' + stars + ' &#9733;</div>';
    }
    return html;
  }

  function renderToolbar() {
    if (!showSearch && !showFilters && !showSort) return "";
    var filterLabel = ratingFilter ? ratingFilter + " &#9733;" : "Filters";
    var html = '<div class="jm-toolbar">';
    if (showSearch) {
      html += '<div class="jm-search-wrap"><input id="jm-search-input" class="jm-search-input" type="text" placeholder="Search reviews&hellip;" value="' + escapeHtml(searchQuery) + '"></div>';
    }
    if (showFilters) {
      html += '<div class="jm-filter-wrap">' +
        '<button class="jm-filter-btn' + (ratingFilter ? " active" : "") + '" id="jm-filter-btn">' + filterLabel + '</button>' +
        '<div class="jm-filter-panel" id="jm-filter-panel">' + renderFilterOptions() + "</div>" +
        "</div>";
    }
    if (showSort) {
      html += '<select class="jm-sort-select" id="jm-sort-select">' +
        '<option value="newest"'  + (currentSort === "newest"  ? " selected" : "") + '>Newest</option>' +
        '<option value="oldest"'  + (currentSort === "oldest"  ? " selected" : "") + '>Oldest</option>' +
        '<option value="highest"' + (currentSort === "highest" ? " selected" : "") + '>Highest rated</option>' +
        '<option value="lowest"'  + (currentSort === "lowest"  ? " selected" : "") + '>Lowest rated</option>' +
        '</select>';
    }
    html += "</div>";
    return html;
  }

  function renderPagination(total, current) {
    if (!showPagination || total <= 1) return "";
    var html = '<div class="jm-pagination">';
    html += '<button class="jm-page-btn' + (current <= 1 ? " disabled" : "") + '" data-page="' + (current - 1) + '">&lsaquo;</button>';

    var pages = [];
    if (total <= 7) {
      for (var i = 1; i <= total; i++) pages.push(i);
    } else {
      pages.push(1);
      if (current > 3) pages.push("&hellip;");
      for (var p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) pages.push(p);
      if (current < total - 2) pages.push("&hellip;");
      pages.push(total);
    }

    pages.forEach(function (page) {
      if (page === "&hellip;") {
        html += '<span class="jm-page-ellipsis">&hellip;</span>';
      } else {
        html += '<button class="jm-page-btn' + (page === current ? " active" : "") + '" data-page="' + page + '">' + page + "</button>";
      }
    });

    html += '<button class="jm-page-btn' + (current >= total ? " disabled" : "") + '" data-page="' + (current + 1) + '">&rsaquo;</button>';
    html += "</div>";
    return html;
  }

  function fetchStats() {
    var params = new URLSearchParams({ shop: shop, type: "stats" });
    if (productId) params.set("product_id", productId);
    return fetch(PROXY_URL + "?" + params.toString())
      .then(function (res) { return res.json(); })
      .catch(function () { return null; });
  }

  function fetchReviews(page) {
    var params = new URLSearchParams({
      shop: shop, type: "reviews", status: "published",
      limit: root.dataset.limit || 20, page: page, sort: currentSort,
    });
    if (productId)    params.set("product_id", productId);
    if (ratingFilter) params.set("rating", ratingFilter);
    if (searchQuery)  params.set("search", searchQuery);
    return fetch(PROXY_URL + "?" + params.toString()).then(function (res) { return res.json(); });
  }

  function attachToolbarListeners() {
    var searchInput = document.getElementById("jm-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        clearTimeout(searchTimer);
        var val = this.value;
        searchTimer = setTimeout(function () { searchQuery = val.trim(); loadPage(1); }, 300);
      });
    }

    var sortSelect = document.getElementById("jm-sort-select");
    if (sortSelect) {
      sortSelect.addEventListener("change", function () { currentSort = this.value; loadPage(1); });
    }

    var filterBtn   = document.getElementById("jm-filter-btn");
    var filterPanel = document.getElementById("jm-filter-panel");
    if (filterBtn && filterPanel) {
      filterBtn.addEventListener("click", function (e) { e.stopPropagation(); filterPanel.classList.toggle("open"); });
      filterPanel.querySelectorAll(".jm-filter-option").forEach(function (option) {
        option.addEventListener("click", function () {
          ratingFilter = parseInt(this.getAttribute("data-rating")) || 0;
          filterPanel.classList.remove("open");
          var toolbarArea = document.getElementById("jm-toolbar-area");
          if (toolbarArea) toolbarArea.innerHTML = renderToolbar();
          loadPage(1);
        });
      });
    }
    document.addEventListener("click", function (e) {
      if (filterPanel && !filterPanel.contains(e.target) && e.target !== filterBtn) {
        filterPanel.classList.remove("open");
      }
    }, { once: true });

    var paginationArea = document.getElementById("jm-pagination-area");
    if (paginationArea) {
      paginationArea.addEventListener("click", function (e) {
        var btn = e.target.closest(".jm-page-btn");
        if (!btn || btn.classList.contains("disabled") || btn.classList.contains("active")) return;
        var page = parseInt(btn.getAttribute("data-page"));
        if (page && page >= 1 && page <= totalPages) loadPage(page);
      });
    }
  }

  function loadPage(page) {
    currentPage = page;
    var reviewsList    = document.getElementById("jm-reviews-list");
    var paginationArea = document.getElementById("jm-pagination-area");
    if (reviewsList) reviewsList.innerHTML = '<div class="jm-loading">Loading&hellip;</div>';

    fetchReviews(page).then(function (data) {
      var reviews    = data.reviews    || [];
      var pagination = data.pagination || {};
      totalPages = pagination.totalPages || 1;
      var isProductPage = root.dataset.templateName === "product";
      if (reviewsList)    reviewsList.innerHTML    = renderReviews(reviews, isProductPage);
      if (paginationArea) paginationArea.innerHTML = renderPagination(totalPages, currentPage);
      var modalBox = document.getElementById("jm-modal-box");
      if (modalBox && page > 1) {
        modalBox.scrollTop = (document.getElementById("jm-toolbar-area") || modalBox).offsetTop - 10;
      }
      attachToolbarListeners();
    }).catch(function () {
      if (reviewsList) reviewsList.innerHTML = '<div class="jm-error">Unable to load reviews. Please try again.</div>';
    });
  }

  function renderModal(data) {
    var totalCount  = data.totalCount  || 0;
    var avgRating   = data.averageRating || 0;
    var breakdown   = data.breakdown   || {};
    var reviews     = data.reviews     || [];
    var pagination  = data.pagination  || {};
    totalPages = pagination.totalPages || 1;

    var isProductPage = root.dataset.templateName === "product";
    var isIndexPage   = root.dataset.templateName === "index";
    var shopName      = root.dataset.shopName    || "";
    var productTitle  = root.dataset.productTitle || "";
    var modalTitle    = root.dataset.modalTitle   || "Customer Reviews";
    if (isProductPage && productTitle) modalTitle = productTitle;
    else if (isIndexPage) modalTitle = shopName + " Reviews";

    var titleEl = document.querySelector(".jm-modal-title");
    if (titleEl) titleEl.textContent = modalTitle;

    var summary = '<div class="jm-summary">' +
      '<div class="jm-big-rating">' + avgRating.toFixed(1) + "</div>" +
      "<div><div>" + renderStars(avgRating, 18) + '</div>' +
      '<div class="jm-total">Based on ' + totalCount + " review" + (totalCount !== 1 ? "s" : "") + "</div></div>" +
      "</div>";

    var modalContent = document.getElementById("jm-modal-content");
    if (!modalContent) return;

    var writeBtn = showWriteBtn ? '<button class="jm-write-btn">' + escapeHtml(writeBtnText) + "</button>" : "";

    modalContent.innerHTML =
      '<div id="jm-summary-area"></div>' +
      '<div id="jm-bars-area"></div>' +
      '<hr class="jm-divider">' +
      (writeBtnPosition === "top"    ? '<div id="jm-write-btn-area">' + writeBtn + "</div>" : "") +
      '<div id="jm-toolbar-area"></div>' +
      '<div id="jm-reviews-list"></div>' +
      (writeBtnPosition === "center" ? '<div id="jm-write-btn-area">' + writeBtn + "</div>" : "") +
      '<div id="jm-pagination-area"></div>' +
      (writeBtnPosition !== "top" && writeBtnPosition !== "center" ? '<div id="jm-write-btn-area">' + writeBtn + "</div>" : "");

    document.getElementById("jm-summary-area").innerHTML = summary;

    var barsArea = document.getElementById("jm-bars-area");
    barsArea.innerHTML = renderBreakdown(breakdown, totalCount);
    animateBarFills(barsArea);

    var toolbarArea = document.getElementById("jm-toolbar-area");
    if (toolbarArea) toolbarArea.innerHTML = renderToolbar();

    document.getElementById("jm-reviews-list").innerHTML    = renderReviews(reviews, isProductPage);
    document.getElementById("jm-pagination-area").innerHTML = renderPagination(totalPages, currentPage);

    updateHeaderStats(avgRating, totalCount);
    attachToolbarListeners();

    if (showWriteBtn) {
      var writeBtnEl = modalContent.querySelector(".jm-write-btn");
      if (writeBtnEl) {
        writeBtnEl.addEventListener("click", function () {
          modalOverlay.classList.remove("jm-open");
          window.dispatchEvent(new CustomEvent("spark:open-write-review", { detail: { productId: productId || null } }));
        });
      }
    }
  }

  if (floatingBtn) {
    floatingBtn.addEventListener("click", function () {
      modalOverlay.classList.add("jm-open");
      if (!reviewsLoaded) {
        var modalContent = document.getElementById("jm-modal-content");
        if (modalContent) modalContent.innerHTML = '<div class="jm-loading">Loading reviews&hellip;</div>';
        fetchReviews(1).then(function (data) {
          reviewsLoaded = true;
          renderModal(data);
        }).catch(function () {
          if (modalContent) modalContent.innerHTML = '<div class="jm-error">Unable to load reviews. Please try again later.</div>';
        });
      }
    });
  }

  if (closeBtn) closeBtn.addEventListener("click", function () { modalOverlay.classList.remove("jm-open"); });
  if (modalOverlay) {
    modalOverlay.addEventListener("click", function (e) { if (e.target === modalOverlay) modalOverlay.classList.remove("jm-open"); });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modalOverlay && modalOverlay.classList.contains("jm-open")) {
      modalOverlay.classList.remove("jm-open");
    }
  });
  fetchStats().then(function (stats) {
    if (stats) updateHeaderStats(stats.averageRating || 0, stats.totalCount || 0);
    else updateHeaderStats(0, 0);
  });
})();




