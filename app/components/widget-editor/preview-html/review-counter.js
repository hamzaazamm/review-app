function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[char]);
}

function countLabel(count, format) {
  const label = count === 1 ? "review" : "reviews";
  const formatted = Number(count || 0).toLocaleString();
  if (format === "compact") return formatted;
  if (format === "based_on") return `Based on ${formatted} ${label}`;
  return `${formatted} ${label}`;
}

function starSvg(fill, stroke, size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
}

function renderStars(rating, starColor, emptyStarColor, size) {
  return [1, 2, 3, 4, 5]
    .map((index) => starSvg(rating >= index ? starColor : emptyStarColor, rating >= index ? starColor : emptyStarColor, size))
    .join("");
}

export function buildReviewCounterHtml(styles, behavior) {
  const {
    starColor = "#f5a623",
    emptyStarColor = "#d8dde3",
    textColor = "#1a1a1a",
    bgColor = "#ffffff",
    borderColor = "#e1e3e5",
    borderRadius = 8,
  } = styles;
  const {
    widgetTitle = "Loved by customers",
    showWidgetTitle = true,
    layout = "compact",
    ratingFontSize = 28,
    summaryFontSize = 14,
    paddingVertical = 16,
    alignment = "center",
    fontFamily = "inherit",
    starSize = 24,
    showRatingNumber = true,
    showStars = true,
    showReviewCount = true,
    showCheckIcon = true,
    showSummaryText = true,
    countFormat = "based_on",
    emptyStateText = "No reviews yet.",
    clickBehavior = "none",
  } = behavior;

  const mockAvg = 4.7;
  const mockCount = 2847;
  const justifyContent = alignment === "center" ? "center" : alignment === "right" ? "flex-end" : "flex-start";
  const size = Number(starSize) || 24;
  const cardClass = `counter counter--${layout}${clickBehavior === "scroll_to_reviews" ? " counter--clickable" : ""}`;
  const content = mockCount > 0
    ? `${showWidgetTitle ? `<div class="counter-title">${escapeHtml(widgetTitle)}</div>` : ""}
      <div class="counter-row">
        ${showCheckIcon ? `<span class="check"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="10" fill="${starColor}"/><path d="M5.5 10.5L8.5 13.5L14.5 7" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>` : ""}
        ${showRatingNumber ? `<span class="rating">${mockAvg.toFixed(1)}</span>` : ""}
        ${showStars ? `<span class="stars">${renderStars(mockAvg, starColor, emptyStarColor, size)}</span>` : ""}
        ${showReviewCount ? `<span class="count">${escapeHtml(countLabel(mockCount, countFormat))}</span>` : ""}
      </div>
      ${showSummaryText ? `<p class="summary">${mockAvg.toFixed(1)} out of 5 stars ${escapeHtml(countLabel(mockCount, "based_on").toLowerCase())}</p>` : ""}`
    : `<div class="empty">${escapeHtml(emptyStateText)}</div>`;

  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box;margin:0;padding:0}html,body{background:#f4f5f6;color:${textColor};font-family:${fontFamily},ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;overflow:hidden}.preview-shell{padding:36px 28px 44px;background:linear-gradient(180deg,#fff 0%,#f4f5f6 100%);min-height:420px}.hero{max-width:1060px;margin:0 auto 28px;display:grid;grid-template-columns:1.1fr .9fr;gap:24px;align-items:center}.copy{height:220px;background:#fff;border:1px solid #e6e8eb;border-radius:18px;padding:28px;box-shadow:0 18px 50px rgba(15,23,42,.06)}.line{height:16px;background:#eef0f2;border-radius:99px;margin-bottom:14px}.line-lg{width:70%;height:28px}.line-sm{width:46%}.counter-wrap{text-align:${alignment};padding:${Number(paddingVertical) || 16}px 0}.counter{display:inline-flex;flex-direction:column;align-items:${justifyContent};gap:8px;color:${textColor};background:${bgColor};border:1px solid ${borderColor};border-radius:${Number(borderRadius) || 8}px;padding:22px 26px;min-width:300px;box-shadow:0 18px 40px rgba(15,23,42,.08)}.counter--badge{border-radius:999px;min-width:auto;padding:18px 26px}.counter--stacked .counter-row{flex-direction:column;gap:7px}.counter--inline{flex-direction:row;align-items:center;gap:14px}.counter--clickable{cursor:pointer}.counter-title{font-size:${Number(summaryFontSize) || 14}px;font-weight:800;opacity:.78}.counter-row{display:flex;align-items:center;justify-content:${justifyContent};gap:8px;flex-wrap:wrap}.check,.stars{display:inline-flex;align-items:center}.stars{gap:2px}.rating{font-size:${Number(ratingFontSize) || 28}px;font-weight:850;line-height:1}.count,.summary,.empty{font-size:${Number(summaryFontSize) || 14}px;line-height:1.4}.summary{opacity:.68}.below-grid{max-width:1060px;margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.tile{height:150px;background:#fff;border:1px solid #e6e8eb;border-radius:18px}@media(max-width:760px){.preview-shell{padding:22px 16px;min-height:360px}.hero{grid-template-columns:1fr}.counter{min-width:0;width:100%}.counter--inline{flex-direction:column}.below-grid{grid-template-columns:1fr}}
</style>
</head>
<body>
  <div class="preview-shell">
    <section class="hero">
      <div class="copy"><div class="line line-lg"></div><div class="line"></div><div class="line"></div><div class="line line-sm"></div></div>
      <div class="counter-wrap"><div class="${cardClass}">${content}</div></div>
    </section>
    <section class="below-grid"><div class="tile"></div><div class="tile"></div><div class="tile"></div></section>
  </div>
<script>
(function(){function notify(){window.parent.postMessage({type:'resize',height:document.body.scrollHeight},'*')}window.addEventListener('load',notify);if(typeof ResizeObserver!=='undefined'){new ResizeObserver(notify).observe(document.body)}})();
</script>
</body>
</html>`;
}
