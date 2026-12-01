function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatCount(count, format) {
  if (format === "parentheses") return `(${count})`;
  if (format === "compact") return String(count);
  return `${count} reviews`;
}

export function buildStarRatingHtml(styles, behavior) {
  const {
    starColor = "#f5a623",
    emptyStarColor = "#d8dde3",
    textColor = "#1a1a1a",
    ratingTextColor = textColor,
    countTextColor = textColor,
  } = styles;
  const {
    starSize = 18,
    countSize = 13,
    showCount = true,
    showRatingValue = true,
    countFormat = "short",
    alignment = "left",
    layout = "inline",
    gap = 6,
    starCount = 5,
    clickBehavior = "none",
  } = behavior;

  const mockAvg = 4.8;
  const mockCount = 123;
  const safeStarCount = Math.min(Math.max(Number(starCount) || 5, 1), 5);
  const stars = "&#9733;".repeat(safeStarCount);
  const pct = ((mockAvg / 5) * 100).toFixed(0);
  const countText = escapeHtml(formatCount(mockCount, countFormat));
  const isStacked = layout === "stacked";
  const isClickable = clickBehavior !== "none";

  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #ffffff; color: #151515; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; overflow: hidden; }
.preview-shell { padding: 34px 28px 44px; background: linear-gradient(180deg, #ffffff 0%, #fbfbfa 100%); }
.product-grid { display: grid; grid-template-columns: minmax(260px, 360px) minmax(280px, 1fr); gap: 18px; align-items: start; max-width: 1180px; margin: 0 auto; }
.product-media { height: 350px; background: #f4f4f3; border-radius: 2px; }
.product-details { padding-top: 2px; max-width: 420px; }
.skeleton-line { height: 29px; background: #f4f4f3; margin-bottom: 18px; }
.skeleton-line.short { width: 84px; height: 18px; margin-top: 22px; }
.price-row { display: flex; gap: 10px; align-items: center; margin: 22px 0; }
.price { color: #bcc0c4; font-size: 14px; font-weight: 700; }
.price-box { width: 44px; height: 24px; background: #f5f5f4; }
.quantity { display: inline-flex; align-items: center; justify-content: space-around; width: 92px; height: 30px; border: 1px solid #d4d7da; border-radius: 18px; color: #c4c8cc; font-weight: 700; margin-bottom: 20px; }
.button-outline { width: 100%; height: 30px; border: 1px solid #cfd3d6; border-radius: 18px; margin: 10px 0; }
.button-solid { width: 100%; height: 28px; border-radius: 16px; background: #c9c9c9; }
.rr-star-wrap { text-align: ${alignment}; margin: 16px 0 18px; }
.rr-star-badge { display: inline-flex; flex-direction: ${isStacked ? "column" : "row"}; align-items: ${isStacked ? alignment === "right" ? "flex-end" : alignment === "center" ? "center" : "flex-start" : "center"}; gap: ${Number(gap) || 0}px; font-family: inherit; cursor: ${isClickable ? "pointer" : "default"}; transition: opacity .15s ease; }
.rr-star-badge:hover { opacity: ${isClickable ? "0.82" : "1"}; }
.rr-stars-row { display: inline-flex; align-items: center; gap: ${Number(gap) || 0}px; }
.rr-stars { position: relative; display: inline-block; font-size: ${Number(starSize) || 18}px; line-height: 1; letter-spacing: 1px; }
.rr-stars-empty { color: ${emptyStarColor}; }
.rr-stars-filled { position: absolute; inset: 0 auto auto 0; overflow: hidden; white-space: nowrap; color: ${starColor}; }
.rr-rating { font-size: ${Number(countSize) || 13}px; color: ${ratingTextColor}; font-weight: 600; line-height: 1; }
.rr-count { font-size: ${Number(countSize) || 13}px; color: ${countTextColor}; line-height: 1; }
.below-grid { display: grid; grid-template-columns: repeat(3, minmax(160px, 1fr)); gap: 106px; max-width: 1134px; margin: 36px auto 0; padding: 0 45px; }
.below-card { height: 210px; background: #f4f4f3; }
@media (max-width: 760px) {
  .preview-shell { padding: 22px 16px 30px; }
  .product-grid { grid-template-columns: 1fr; gap: 20px; }
  .product-media { height: 260px; }
  .product-details { max-width: none; }
  .below-grid { grid-template-columns: 1fr; gap: 18px; padding: 0; }
}
</style>
</head>
<body>
<main class="preview-shell">
  <section class="product-grid">
    <div class="product-media"></div>
    <div class="product-details">
      <div class="skeleton-line"></div>
      <div class="rr-star-wrap">
        <div class="rr-star-badge" aria-label="${mockAvg} out of 5 stars from ${mockCount} reviews">
          <span class="rr-stars-row">
            <span class="rr-stars">
              <span class="rr-stars-filled" style="width:${pct}%">${stars}</span>
              <span class="rr-stars-empty">${stars}</span>
            </span>
            ${showRatingValue ? `<span class="rr-rating">${mockAvg.toFixed(1)}</span>` : ""}
          </span>
          ${showCount ? `<span class="rr-count">${countText}</span>` : ""}
        </div>
      </div>
      <div class="price-row">
        <span class="price">100.00</span>
        <span class="price-box"></span>
      </div>
      <div class="quantity"><span>-</span><span>1</span><span>+</span></div>
      <div class="button-outline"></div>
      <div class="button-solid"></div>
    </div>
  </section>
  <section class="below-grid" aria-hidden="true">
    <div class="below-card"></div>
    <div class="below-card"></div>
    <div class="below-card"></div>
  </section>
</main>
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
