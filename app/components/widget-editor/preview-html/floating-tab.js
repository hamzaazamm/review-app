export function buildFloatingTabHtml(styles, behavior, options = {}) {
  const { showPopup = false, showBoth = false } = options;
  const modalVisible = showBoth || showPopup;

  const {
    bgColor = "#ffffff",
    starColor = "#f5a623",
    textColor = "#111827",
    modalBgColor = "#ffffff",
    modalAccentColor = "#008060",
    modalTextColor = "#111827",
    writeReviewBtnBgColor = "",
    writeReviewBtnTextColor = "#ffffff",
  } = styles;

  const {
    positionVertical = "middle",
    tabStyle = "stars_rating",
    tabText = "Reviews",
    tabTextPosition = "bottom",
    tabTextSize = 10,
    popupTheme = "default",
    widgetTitle = "Customer Reviews",
    writeReviewButtonText = "Write a Store Review",
    showSearch = true,
    showFilters = true,
    showSort = true,
    showPagination = true,
    showName = true,
    showDates = true,
    showDescription = true,
    showImages = true,
    showPublicReply = true,
    nameFontSize = 15,
    dateFontSize = 12,
    titleFontSize = 14,
    commentFontSize = 13,
    popupStarSize = 14,
    limitReviews = true,
    showWriteReviewButton = true,
    writeReviewBtnSize = "medium",
    writeReviewBtnPosition = "bottom",
    popupWidth = 540,
  } = behavior;

  const btnBg = writeReviewBtnBgColor || modalAccentColor;

  const btnPadding =
    writeReviewBtnSize === "small" ? "7px 14px" : writeReviewBtnSize === "large" ? "14px 20px" : "10px 16px";
  const btnFontSize =
    writeReviewBtnSize === "small" ? "12px" : writeReviewBtnSize === "large" ? "15px" : "13px";

  // Translate positionVertical to CSS
  let topCss = "";
  let hoverTransform = "";
  if (positionVertical === "top") {
    topCss = "top: 20%;";
    hoverTransform = "transform: translateX(-3px);";
  } else if (positionVertical === "bottom") {
    topCss = "bottom: 20%;";
    hoverTransform = "transform: translateX(-3px);";
  } else {
    topCss = "top: 50%; transform: translateY(-50%);";
    hoverTransform = "transform: translateY(-50%) translateX(-3px);";
  }

  const mockAvg = 4.2;
  const mockTotal = 87;
  const breakdown = [
    { star: 5, count: 50 },
    { star: 4, count: 22 },
    { star: 3, count: 8 },
    { star: 2, count: 4 },
    { star: 1, count: 3 },
  ];

  function buildStars(rating, size) {
    let html = "";
    const full = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      html += `<span style="color:${i <= full ? starColor : "#d1d5db"};font-size:${size}px;">&#9733;</span>`;
    }
    return html;
  }

  // ── Tab content ──────────────────────────────────────────────────
  const starsStack = `<div style="display:flex;flex-direction:column;align-items:center;gap:2px;">
    <span style="color:${starColor};font-size:13px;line-height:1;">&#9733;</span>
    <span style="color:${starColor};font-size:13px;line-height:1;">&#9733;</span>
    <span style="color:${starColor};font-size:13px;line-height:1;">&#9733;</span>
    <span style="color:${starColor};font-size:13px;line-height:1;">&#9733;</span>
    <span style="color:#d1d5db;font-size:13px;line-height:1;">&#9733;</span>
  </div>`;

  const avgLabel = `<span style="font-size:12px;font-weight:600;color:${textColor};margin-top:2px;">${mockAvg.toFixed(1)}</span>`;
  const textLabel = `<span style="font-size:${tabTextSize}px;font-weight:700;color:${textColor};writing-mode:vertical-rl;text-orientation:mixed;letter-spacing:0.5px;">${tabText || "Reviews"}</span>`;
  const countLabel = `<span style="font-size:10px;font-weight:600;color:${textColor};">(${mockTotal})</span>`;

  let tabContent = "";
  switch (tabStyle) {
    case "text_only":
      tabContent = textLabel;
      break;
    case "text_with_count":
      tabContent = `${textLabel}${countLabel}`;
      break;
    case "text_with_stars":
      tabContent =
        tabTextPosition === "top"
          ? `${textLabel}${starsStack}`
          : `${starsStack}${textLabel}`;
      break;
    case "stars_with_count":
      tabContent = `${starsStack}${countLabel}`;
      break;
    default:
      tabContent = `${starsStack}${avgLabel}`;
  }

  // ── Popup reviews HTML (theme-aware) ─────────────────────────────
  const mockReviews = [
    {
      name: "Sarah M.",
      rating: 5,
      title: "Absolutely love it!",
      comment: "Great quality and fast delivery.",
      date: "Jan 15, 2025",
      hasImage: true,
      url: "https://example.com/review-video",
      publicReply: "Thank you Sarah!",
    },
    {
      name: "James T.",
      rating: 4,
      title: "Really solid product",
      comment: "Does exactly what it claims.",
      date: "Jan 10, 2025",
      hasImage: false,
      url: "",
      publicReply: null,
    },
  ];

  function buildReviewsHtml() {
    if (popupTheme === "cards") {
      return mockReviews
        .map(
          (r) => `<div style="border:1px solid #e5e7eb;border-radius:10px;padding:14px;margin-bottom:10px;background:#fafafa;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <div style="width:30px;height:30px;border-radius:50%;background:${modalAccentColor};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:white;flex-shrink:0;">${r.name.charAt(0)}</div>
            <div>
              ${showName ? `<div style="font-size:${nameFontSize}px;font-weight:600;color:${modalTextColor};">${r.name}</div>` : ""}
              <div style="font-size:${dateFontSize}px;color:#9ca3af;">${showDates ? r.date + " &bull; " : ""}${buildStars(r.rating, popupStarSize)}</div>
            </div>
          </div>
          ${r.title ? `<div style="font-size:${titleFontSize}px;font-weight:600;color:${modalTextColor};margin-bottom:3px;">${r.title}</div>` : ""}
          ${showDescription ? `<div style="font-size:${commentFontSize}px;color:#4b5563;line-height:1.5;">${r.comment}</div>` : ""}
          ${r.url ? `<a class="jm-review-video" href="${r.url}" target="_blank" rel="noopener noreferrer">Watch video</a>` : ""}
        </div>`,
        )
        .join("");
    }

    if (popupTheme === "align") {
      return mockReviews
        .map(
          (r) => `<div style="padding:10px 0;border-bottom:1px solid rgba(0,0,0,0.06);">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
            ${showName ? `<span style="font-size:${nameFontSize}px;font-weight:600;color:${modalTextColor};">${r.name}</span>` : ""}
            ${showDates ? `<span style="font-size:${dateFontSize}px;color:#9ca3af;">${r.date}</span>` : ""}
          </div>
          <div style="margin-bottom:4px;">${buildStars(r.rating, popupStarSize)}</div>
          ${r.title ? `<div style="font-size:${titleFontSize}px;font-weight:600;color:${modalTextColor};margin-bottom:2px;">${r.title}</div>` : ""}
          ${showDescription ? `<div style="font-size:${commentFontSize}px;color:#4b5563;line-height:1.5;">${r.comment}</div>` : ""}
          ${r.url ? `<a class="jm-review-video" href="${r.url}" target="_blank" rel="noopener noreferrer">Watch video</a>` : ""}
        </div>`,
        )
        .join("");
    }

    if (popupTheme === "slider") {
      const cards = mockReviews
        .map(
          (r) => `<div style="flex:0 0 85%;background:${modalBgColor};border:1px solid #e5e7eb;border-radius:10px;padding:14px;scroll-snap-align:start;">
          <div style="margin-bottom:6px;">${buildStars(r.rating, popupStarSize)}</div>
          ${r.title ? `<div style="font-size:${titleFontSize}px;font-weight:700;color:${modalTextColor};margin-bottom:3px;">${r.title}</div>` : ""}
          ${showDescription ? `<div style="font-size:${commentFontSize}px;color:#4b5563;line-height:1.5;margin-bottom:8px;">${r.comment}</div>` : ""}
          ${r.url ? `<a class="jm-review-video" href="${r.url}" target="_blank" rel="noopener noreferrer">Watch video</a>` : ""}
          ${showName ? `<div style="font-size:${nameFontSize}px;font-weight:600;color:${modalTextColor};">${r.name}</div>` : ""}
          ${showDates ? `<div style="font-size:${dateFontSize}px;color:#9ca3af;">${r.date}</div>` : ""}
        </div>`,
        )
        .join("");
      return `<div style="display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px;">${cards}</div>`;
    }

    // default
    return mockReviews
      .map((r) => {
        const avatarRow = showName
          ? `<div class="jm-reviewer">
          <div class="jm-avatar" style="background:${modalAccentColor}">${r.name.charAt(0)}</div>
          <div>
            <div class="jm-reviewer-name" style="font-size:${nameFontSize}px;color:${modalTextColor}">${r.name}</div>
            ${showDates ? `<div class="jm-review-meta" style="font-size:${dateFontSize}px;">${r.date} &bull; ${buildStars(r.rating, popupStarSize)}</div>` : `<div class="jm-review-meta">${buildStars(r.rating, popupStarSize)}</div>`}
          </div>
        </div>`
          : `<div style="margin-bottom:6px;">${buildStars(r.rating, popupStarSize)}${showDates ? ` <span style="font-size:${dateFontSize}px;color:#9ca3af;">${r.date}</span>` : ""}</div>`;
        const commentHtml = showDescription
          ? `<div class="jm-review-text" style="font-size:${commentFontSize}px;">${r.comment}</div>`
          : "";
        const imgHtml =
          showImages && r.hasImage
            ? `<div style="display:flex;gap:6px;margin-top:8px;"><div style="width:52px;height:52px;border-radius:5px;background:#e5e7eb;"></div><div style="width:52px;height:52px;border-radius:5px;background:#d1d5db;"></div></div>`
            : "";
        const videoHtml = r.url
          ? `<a class="jm-review-video" href="${r.url}" target="_blank" rel="noopener noreferrer">Watch video</a>`
          : "";
        const replyHtml =
          showPublicReply && r.publicReply
            ? `<div class="jm-reply-block"><div class="jm-reply-label">🏪 Response</div><div class="jm-reply-text">${r.publicReply}</div></div>`
            : "";
        return `<div class="jm-review-item">
        ${avatarRow}
        <div class="jm-review-title" style="font-size:${titleFontSize}px;color:${modalTextColor}">${r.title}</div>
        ${commentHtml}${imgHtml}${videoHtml}${replyHtml}
      </div>`;
      })
      .join("");
  }

  const barsHtml = breakdown
    .map((b) => {
      const pct = ((b.count / mockTotal) * 100).toFixed(0);
      return `<div class="jm-bar-row">
        <div class="jm-bar-label" style="color:${modalTextColor}">${b.star} &#9733;</div>
        <div class="jm-bar-track-wrapper">
          <div class="jm-bar-track"><div class="jm-bar-fill" style="width:${pct}%;background:${modalAccentColor}"></div></div>
        </div>
        <div class="jm-bar-stats"><span class="jm-bar-count">(${b.count})</span></div>
      </div>`;
    })
    .join("");

  const writeBtnHtml = showWriteReviewButton
    ? `<button class="jm-write-btn" style="background:${btnBg};color:${writeReviewBtnTextColor};padding:${btnPadding};font-size:${btnFontSize};">${writeReviewButtonText}</button>`
    : "";

  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: #f4f5f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; position: relative; min-height: ${modalVisible ? "760px" : "420px"}; overflow: hidden; }

.page-mockup { padding: 28px 24px; }
.page-hero { background: #e5e7eb; border-radius: 10px; height: 80px; margin-bottom: 14px; }
.page-line { background: #d1d5db; border-radius: 4px; height: 12px; margin-bottom: 8px; }
.page-line.short { width: 60%; }
.page-line.shorter { width: 40%; }

#jm-floating-btn {
  position: absolute;
  right: 0;
  ${topCss}
  background: ${bgColor};
  border: 1px solid rgba(0,0,0,0.1);
  border-right: none;
  border-radius: 10px 0 0 10px;
  padding: 10px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  cursor: pointer;
  z-index: 100;
  box-shadow: -3px 0 12px rgba(0,0,0,0.08);
  transition: transform 0.2s;
}
#jm-floating-btn:hover { ${hoverTransform} }

.jm-modal-open {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
}
#jm-modal-box {
  background: ${modalBgColor};
  border-radius: 14px;
  width: 92%;
  max-width: ${popupWidth}px;
  max-height: 620px;
  overflow-y: auto;
  padding: 20px;
  position: relative;
  animation: jmSlideUp 0.25s ease;
}
@keyframes jmSlideUp { from { opacity:0; transform: translateY(14px); } to { opacity:1; transform: translateY(0); } }
#jm-close-btn { position: absolute; top: 12px; right: 14px; background: none; border: none; font-size: 18px; cursor: pointer; color: #6b7280; }
.jm-modal-title { font-size: 16px; font-weight: 700; color: ${modalTextColor}; margin: 0 0 14px 0; padding-right: 20px; }
.jm-summary { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid rgba(0,0,0,0.08); }
.jm-big-rating { font-size: 38px; font-weight: 800; color: ${modalTextColor}; line-height: 1; }
.jm-total { font-size: 12px; color: #6b7280; margin-top: 4px; }
.jm-rating-bars { margin: 0 0 12px 0; }
.jm-bar-row { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
.jm-bar-label { min-width: 36px; font-size: 13px; font-weight: 600; color: ${modalTextColor}; }
.jm-bar-track-wrapper { flex: 1; }
.jm-bar-track { width: 100%; height: 8px; background: #e5e7eb; border-radius: 5px; overflow: hidden; position: relative; display: block; }
.jm-bar-fill { height: 100%; background: ${modalAccentColor}; border-radius: 5px; position: absolute; left: 0; top: 0; }
.jm-bar-stats { min-width: 50px; display: flex; justify-content: flex-end; }
.jm-bar-count { font-size: 12px; color: #6b7280; }
.jm-divider { border: none; border-top: 1px solid rgba(0,0,0,0.08); margin: 14px 0 12px; }
.jm-review-item { margin-bottom: 14px; padding-bottom: 14px; border-bottom: 1px solid rgba(0,0,0,0.06); }
.jm-review-item:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
.jm-reviewer { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.jm-avatar { width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: white; flex-shrink: 0; }
.jm-reviewer-name { font-weight: 600; color: ${modalTextColor}; }
.jm-review-meta { color: #9ca3af; margin-top: 2px; }
.jm-review-title { font-weight: 600; color: ${modalTextColor}; margin: 6px 0 3px; }
.jm-review-text { color: #4b5563; line-height: 1.5; }
.jm-review-video { display:inline-flex; margin-top:8px; color:${modalAccentColor}; font-size:12px; font-weight:700; text-decoration:none; }
.jm-review-video:hover { text-decoration:underline; }
.jm-write-btn {
  width: 100%;
  margin-top: 14px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s;
}
.jm-write-btn:hover { opacity: 0.88; }
.jm-toolbar { display:flex; align-items:center; gap:6px; margin-bottom:12px; flex-wrap:wrap; }
.jm-search-mock { flex:1; min-width:80px; height:28px; border:1px solid #e5e7eb; border-radius:14px; background:#fafafa; }
.jm-tool-btn { height:28px; padding:0 10px; border:1px solid #e5e7eb; border-radius:14px; background:#fafafa; font-size:11px; color:#374151; white-space:nowrap; }
.jm-pagination { display:flex; justify-content:center; gap:5px; margin-top:14px; }
.jm-page-btn { width:26px; height:26px; border-radius:50%; border:1px solid #e5e7eb; background:#fafafa; font-size:11px; display:flex; align-items:center; justify-content:center; color:#374151; }
.jm-page-btn.active { background:${modalAccentColor}; border-color:${modalAccentColor}; color:white; }
.jm-reply-block { margin-top:8px; background:rgba(0,0,0,0.04); border-left:3px solid ${modalAccentColor}; border-radius:0 5px 5px 0; padding:6px 10px; }
.jm-reply-label { font-size:10px; font-weight:700; color:${modalTextColor}; opacity:0.7; margin-bottom:2px; }
.jm-reply-text { font-size:11px; color:#4b5563; line-height:1.4; margin:0; }
${behavior.hideOnMobile ? `@media (max-width: 1023px) { #jm-floating-btn { display: none; } }` : ""}
</style>
</head>
<body>

<div class="page-mockup">
  <div class="page-hero"></div>
  <div class="page-line"></div>
  <div class="page-line short"></div>
  <div class="page-line shorter"></div>
</div>

<div id="jm-floating-btn" onclick="document.getElementById('modal').style.display='flex'">
  ${tabContent}
</div>

<div id="modal" class="jm-modal-open" style="display:${modalVisible ? "flex" : "none"}">
  <div id="jm-modal-box">
    <button id="jm-close-btn" onclick="document.getElementById('modal').style.display='none'">&#x2715;</button>
    <div class="jm-modal-title">${widgetTitle}</div>
    <div class="jm-summary">
      <div class="jm-big-rating">${mockAvg.toFixed(1)}</div>
      <div>
        <div>${buildStars(mockAvg, 16)}</div>
        <div class="jm-total">Based on ${mockTotal} reviews</div>
      </div>
    </div>
    <div class="jm-rating-bars">${barsHtml}</div>
    <hr class="jm-divider">
    ${showWriteReviewButton && writeReviewBtnPosition === "top" ? writeBtnHtml : ""}
    ${(showSearch || showFilters || showSort) ? `<div class="jm-toolbar">
      ${showSearch ? `<div class="jm-search-mock"></div>` : ""}
      ${showFilters ? `<div class="jm-tool-btn">&#9783; Filters</div>` : ""}
      ${showSort ? `<div class="jm-tool-btn">Newest &#9662;</div>` : ""}
    </div>` : ""}
    ${buildReviewsHtml()}
    ${showWriteReviewButton && writeReviewBtnPosition === "center" ? writeBtnHtml : ""}
    ${showPagination && limitReviews ? `<div class="jm-pagination">
      <div class="jm-page-btn">&#8249;</div>
      <div class="jm-page-btn active">1</div>
      <div class="jm-page-btn">2</div>
      <div class="jm-page-btn">3</div>
      <div class="jm-page-btn">&#8250;</div>
    </div>` : ""}
    ${showWriteReviewButton && writeReviewBtnPosition !== "top" && writeReviewBtnPosition !== "center" ? writeBtnHtml : ""}
  </div>
</div>

<script>
(function(){
  function notify(){ window.parent.postMessage({ type:'resize', height: document.body.scrollHeight },'*'); }
  window.addEventListener('load', notify);
  if(typeof ResizeObserver!=='undefined'){ new ResizeObserver(notify).observe(document.body); }
})();
</script>
</body>
</html>`;
}
