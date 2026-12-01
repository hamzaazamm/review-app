(function () {
  var PROXY_URL = "/apps/spark-reviews-widget";

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // ── Global SparkReviews API ────────────────────────────────────────────────
  // Shared registry so floating-review-tab can trigger the write-review modal.

  window.SparkReviews = window.SparkReviews || {};
  window.SparkReviews.writeReviewForms = window.SparkReviews.writeReviewForms || {};

  window.SparkReviews.hasWriteReviewForm = function (productId) {
    return Object.keys(window.SparkReviews.writeReviewForms || {}).some(function (sectionId) {
      var form = window.SparkReviews.writeReviewForms[sectionId];
      return !productId || !form.productId || String(form.productId) === String(productId);
    });
  };

  window.SparkReviews.openWriteReview = function (productId) {
    var forms = window.SparkReviews.writeReviewForms || {};
    var match = Object.keys(forms).find(function (sectionId) {
      var form = forms[sectionId];
      return !productId || !form.productId || String(form.productId) === String(productId);
    });
    if (!match) return false;
    forms[match].open();
    return true;
  };

  if (!window.SparkReviews.writeReviewListenerAttached) {
    window.SparkReviews.writeReviewListenerAttached = true;
    window.addEventListener("spark:open-write-review", function (event) {
      window.SparkReviews.openWriteReview(event.detail && event.detail.productId);
    });
  }

  // ── Helper: read boolean data attribute with fallback ──────────────────────

  function bool(root, key, fallback) {
    if (!(key in root.dataset)) return fallback;
    return root.dataset[key] !== "false";
  }

  // ── Per-block init ─────────────────────────────────────────────────────────

  function initBlock(root) {
    var sectionId = root.dataset.sectionId;
    var productId = root.dataset.productId;

    if (!sectionId || root.dataset.sparkWriteReviewInitialized === "true") return;
    root.dataset.sparkWriteReviewInitialized = "true";

    var config = {
      showTitle:        bool(root, "showTitle", true),
      requireTitle:     bool(root, "requireTitle", false),
      showVideoUrl:     bool(root, "showVideoUrl", true),
      allowImages:      bool(root, "allowImages", true),
      maxImages:        Math.min(Math.max(parseInt(root.dataset.maxImages || "5", 10) || 5, 1), 5),
      minReviewLength:  Math.max(parseInt(root.dataset.minReviewLength || "1", 10) || 1, 1),
      requireConsent:   bool(root, "requireConsent", false),
      enableHoneypot:   bool(root, "enableHoneypot", true),
      autoClose:        bool(root, "autoClose", true),
      autoCloseDelay:   Math.max(parseInt(root.dataset.autoCloseDelay || "2000", 10) || 2000, 500),
      submitText:       root.dataset.submitText    || "Submit Review",
      successMessage:   root.dataset.successMessage || "Thank you! Your review has been submitted.",
      errorMessage:     root.dataset.errorMessage   || "Something went wrong. Please try again.",
    };

    // ── DOM refs ─────────────────────────────────────────────────────────────

    var toggleBtn       = root.querySelector("#rw-toggle-" + sectionId);
    var modal           = root.querySelector("#rw-modal-" + sectionId);
    var modalCloseBtn   = root.querySelector(".rw-modal-close");
    var cancelBtn       = root.querySelector(".rw-cancel-btn");
    var submitBtn       = root.querySelector(".rw-submit-btn");
    var form            = root.querySelector("#rw-review-form-" + sectionId);
    var starsContainer  = root.querySelector("#rw-stars-" + sectionId);
    var ratingInput     = root.querySelector("#rw-rating-" + sectionId);
    var successEl       = root.querySelector("#rw-success-" + sectionId);
    var errorEl         = root.querySelector("#rw-error-" + sectionId);

    function field(name) {
      return root.querySelector("#rw-" + name + "-" + sectionId);
    }

    // ── Field validation helpers ──────────────────────────────────────────────

    function setFieldError(name, message) {
      var errorSpan = root.querySelector("#rw-" + name + "-error-" + sectionId);
      var input = field(name);
      if (errorSpan) errorSpan.textContent = message || "";
      if (input) input.classList.toggle("rw-error", !!message);
    }

    function setFeedback(type, message) {
      successEl.hidden = type !== "success";
      errorEl.hidden   = type !== "error";
      if (type === "success") successEl.textContent = message || config.successMessage;
      if (type === "error")   errorEl.textContent   = message || config.errorMessage;
    }

    // ── Form reset ────────────────────────────────────────────────────────────

    function resetForm() {
      ["name", "email", "title", "comment", "url", "company"].forEach(function (name) {
        var input = field(name);
        if (input) input.value = "";
      });
      var imagesInput = field("images");
      if (imagesInput) imagesInput.value = "";
      var consentInput = field("consent");
      if (consentInput) consentInput.checked = false;
      if (starsContainer) {
        starsContainer.querySelectorAll(".rw-star").forEach(function (star) {
          star.classList.remove("active");
        });
      }
      if (ratingInput) ratingInput.value = "";
      ["name", "email", "title", "rating", "comment", "images", "consent"].forEach(function (name) {
        setFieldError(name, "");
      });
      setFeedback(null);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = config.submitText;
      }
    }

    // ── Modal open / close ────────────────────────────────────────────────────

    function openModal() {
      if (!modal) return;
      resetForm();
      modal.classList.add("rw-open");
      modal.setAttribute("aria-hidden", "false");
      var nameInput = field("name");
      if (nameInput) nameInput.focus();
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove("rw-open");
      modal.setAttribute("aria-hidden", "true");
      resetForm();
    }

    // ── Star rating interaction ───────────────────────────────────────────────

    function setStarRating(value) {
      starsContainer.querySelectorAll(".rw-star").forEach(function (star, index) {
        star.classList.toggle("active", index < value);
      });
      ratingInput.value = value;
      setFieldError("rating", "");
    }

    // ── Image validation ──────────────────────────────────────────────────────

    function validateImages() {
      var imagesInput = field("images");
      if (!config.allowImages || !imagesInput) return true;
      var files = Array.from(imagesInput.files || []);
      if (files.length > config.maxImages) {
        setFieldError("images", "Upload up to " + config.maxImages + " images");
        return false;
      }
      var invalid = files.find(function (file) {
        return !file.type || !file.type.startsWith("image/");
      });
      if (invalid) {
        setFieldError("images", "Only image files are supported");
        return false;
      }
      setFieldError("images", "");
      return true;
    }

    // ── Form validation ───────────────────────────────────────────────────────

    function validateForm() {
      var valid       = true;
      var nameInput    = field("name");
      var emailInput   = field("email");
      var titleInput   = field("title");
      var commentInput = field("comment");
      var consentInput = field("consent");
      var honeypot     = field("company");

      // Honeypot — bots fill hidden fields
      if (config.enableHoneypot && honeypot && honeypot.value.trim()) return false;

      if (!nameInput.value.trim()) {
        setFieldError("name", "Please enter your name");
        valid = false;
      } else {
        setFieldError("name", "");
      }

      var email = emailInput.value.trim();
      if (!email) {
        setFieldError("email", "Please enter your email");
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError("email", "Invalid email address");
        valid = false;
      } else {
        setFieldError("email", "");
      }

      if (config.showTitle && config.requireTitle && titleInput && !titleInput.value.trim()) {
        setFieldError("title", "Please enter a title");
        valid = false;
      } else {
        setFieldError("title", "");
      }

      if (!ratingInput.value) {
        setFieldError("rating", "Please select a rating");
        valid = false;
      } else {
        setFieldError("rating", "");
      }

      var comment = commentInput.value.trim();
      if (!comment) {
        setFieldError("comment", "Please write your review");
        valid = false;
      } else if (comment.length < config.minReviewLength) {
        setFieldError("comment", "Review must be at least " + config.minReviewLength + " characters");
        valid = false;
      } else {
        setFieldError("comment", "");
      }

      if (config.requireConsent && consentInput && !consentInput.checked) {
        setFieldError("consent", "Please confirm before submitting");
        valid = false;
      } else {
        setFieldError("consent", "");
      }

      if (!validateImages()) valid = false;

      return valid;
    }

    // ── Build payload ─────────────────────────────────────────────────────────

    function buildPayload() {
      return {
        name:              escapeHtml(field("name").value.trim()),
        email:             field("email").value.trim(),
        title:             config.showTitle && field("title") ? escapeHtml(field("title").value.trim()) : "",
        comment:           escapeHtml(field("comment").value.trim()),
        rating:            parseInt(ratingInput.value, 10),
        url:               config.showVideoUrl && field("url") && field("url").value.trim() || null,
        product_id:        field("product-id") ? field("product-id").value : root.querySelector("#rw-product-id-" + sectionId).value,
        product_title:     root.querySelector("#rw-product-title-" + sectionId).value,
        shop:              root.querySelector("#rw-shop-" + sectionId).value,
        review_token:      new URLSearchParams(window.location.search).get("review_token") || null,
        require_title:     config.showTitle && config.requireTitle,
        require_consent:   config.requireConsent,
        consent:           config.requireConsent ? "true" : "",
        min_review_length: config.minReviewLength,
      };
    }

    function buildFormData(imageFiles) {
      var payload = buildPayload();
      var formData = new FormData();
      Object.keys(payload).forEach(function (key) {
        if (payload[key] !== null && payload[key] !== undefined) {
          formData.append(key, String(payload[key]));
        }
      });
      imageFiles.forEach(function (file) { formData.append("images", file); });
      return formData;
    }

    // ── Submit ────────────────────────────────────────────────────────────────

    function submitReview() {
      if (!validateForm()) return;

      var imagesInput = field("images");
      var imageFiles  = config.allowImages && imagesInput ? Array.from(imagesInput.files || []) : [];
      var hasImages   = imageFiles.length > 0;
      var body        = hasImages ? buildFormData(imageFiles) : JSON.stringify(buildPayload());
      var headers     = hasImages ? {} : { "Content-Type": "application/json" };

      submitBtn.disabled    = true;
      submitBtn.textContent = "Submitting...";
      setFeedback(null);

      fetch(PROXY_URL + "?type=create", { method: "POST", headers: headers, body: body })
        .then(function (response) {
          return response.json().then(function (data) {
            if (!response.ok) throw data;
            return data;
          });
        })
        .then(function () {
          setFeedback("success", config.successMessage);
          if (config.autoClose) {
            setTimeout(closeModal, config.autoCloseDelay);
          } else {
            submitBtn.disabled    = false;
            submitBtn.textContent = config.submitText;
          }
        })
        .catch(function (err) {
          var message = err && err.error ? err.error : config.errorMessage;
          setFeedback("error", message);
          submitBtn.disabled    = false;
          submitBtn.textContent = config.submitText;
        });
    }

    // ── Event listeners ───────────────────────────────────────────────────────

    if (toggleBtn)      toggleBtn.addEventListener("click", openModal);
    if (modalCloseBtn)  modalCloseBtn.addEventListener("click", closeModal);
    if (cancelBtn)      cancelBtn.addEventListener("click", closeModal);
    if (submitBtn)      submitBtn.addEventListener("click", submitReview);

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        submitReview();
      });
    }

    if (modal) {
      modal.addEventListener("click", function (event) {
        if (event.target === modal) closeModal();
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && modal && modal.classList.contains("rw-open")) closeModal();
    });

    if (starsContainer) {
      starsContainer.querySelectorAll(".rw-star").forEach(function (star) {
        star.addEventListener("click", function () {
          setStarRating(parseInt(star.dataset.value, 10));
        });
      });
    }

    // ── Register with global API ──────────────────────────────────────────────

    window.SparkReviews.writeReviewForms[sectionId] = { productId: productId, open: openModal };
    window.dispatchEvent(new CustomEvent("spark:write-review-ready", { detail: { sectionId: sectionId, productId: productId } }));
  }

  function initAllWriteReviewBlocks(scope) {
    var root = scope && scope.querySelectorAll ? scope : document;
    root.querySelectorAll(".review-widget-container[data-section-id]").forEach(initBlock);
  }

  initAllWriteReviewBlocks(document);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initAllWriteReviewBlocks(document);
    });
  }

  document.addEventListener("shopify:section:load", function (event) {
    initAllWriteReviewBlocks(event.target || document);
  });

  if (window.MutationObserver) {
    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (node) {
          if (!node || node.nodeType !== 1) return;
          if (node.matches && node.matches(".review-widget-container[data-section-id]")) {
            initBlock(node);
            return;
          }
          initAllWriteReviewBlocks(node);
        });
      });
    });

    observer.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
