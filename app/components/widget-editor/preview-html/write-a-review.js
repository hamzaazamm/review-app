function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildWriteAReviewHtml(styles, behavior, options = {}) {
  const { showModal = false } = options;
  const {
    primaryColor = "#008060",
    buttonTextColor = "#ffffff",
    textColor = "#1a1a1a",
    bgColor = "#ffffff",
    borderColor = "#e1e3e5",
    inputBorderColor = "#d1d5db",
    starColor = primaryColor,
    borderRadius = 8,
  } = styles;
  const {
    buttonText = "Write a Review",
    modalTitle = "Write a Review",
    submitButtonText = "Submit Review",
    cancelButtonText = "Cancel",
    successMessage = "Thank you! Your review has been submitted.",
    errorMessage = "Something went wrong. Please try again.",
    showSuccessMessage = false,
    successBgColor = "#f0fdf4",
    successTextColor = "#166534",
    successFontSize = 13,
    showErrorMessage = false,
    errorBgColor = "#fef2f2",
    errorTextColor = "#991b1b",
    errorFontSize = 13,
    showTitle = true,
    requireTitle = false,
    showVideoUrl = false,
    allowImages = false,
    maxImages = 5,
    requireConsent = false,
    consentText = "I confirm this review is based on my own experience.",
    modalSize = "default",
    modalCustomWidth = 560,
    buttonWidth = "full",
    buttonAlignment = "center",
    buttonMarginLeft = 0,
    buttonMarginRight = 0,
  } = behavior;

  const modalMax = modalSize === "custom" ? Number(modalCustomWidth) || 560 : modalSize === "wide" ? 720 : modalSize === "compact" ? 460 : 560;
  const isFullWidth = buttonWidth !== "auto";
  const buttonDisplay = isFullWidth ? "width:100%;" : "width:auto;";
  const wrapperStyle = isFullWidth
    ? `text-align:left;margin:16px ${Number(buttonMarginRight) || 0}px 20px ${Number(buttonMarginLeft) || 0}px`
    : `text-align:${buttonAlignment};margin:16px 0 20px`;

  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box;margin:0;padding:0}html,body{background:#fff;color:#151515;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;overflow:hidden}.preview-shell{padding:34px 28px 44px;background:linear-gradient(180deg,#fff 0%,#fbfbfa 100%)}.product-grid{display:grid;grid-template-columns:minmax(260px,360px) minmax(280px,1fr);gap:22px;align-items:start;max-width:1180px;margin:0 auto}.product-media{height:350px;background:#f4f4f3;border-radius:2px}.product-details{padding-top:2px;max-width:430px}.skeleton-line{height:29px;background:#f4f4f3;margin-bottom:18px}.price-row{display:flex;gap:10px;align-items:center;margin:18px 0}.price{color:#bcc0c4;font-size:14px;font-weight:700}.price-box{width:44px;height:24px;background:#f5f5f4}.quantity{display:inline-flex;align-items:center;justify-content:space-around;width:92px;height:30px;border:1px solid #d4d7da;border-radius:18px;color:#c4c8cc;font-weight:700;margin-bottom:16px}.button-outline{width:100%;height:30px;border:1px solid #cfd3d6;border-radius:18px;margin:10px 0}.wr-button-wrap{${wrapperStyle}}.review-widget-trigger-btn{${buttonDisplay}background:${primaryColor};color:${buttonTextColor};border:1px solid ${primaryColor};padding:14px 20px;border-radius:${Number(borderRadius) || 8}px;font-size:16px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.rw-overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:1000;padding:20px;overflow-y:auto}.rw-modal-container{background:${bgColor};color:${textColor};border:1px solid ${borderColor};border-radius:${Number(borderRadius) || 8}px;width:100%;max-width:${modalMax}px;max-height:90vh;overflow-y:auto;box-shadow:0 18px 40px rgba(15,23,42,.16)}.rw-modal-header{display:flex;justify-content:space-between;align-items:center;padding:18px 22px;border-bottom:1px solid ${borderColor}}.rw-modal-title{font-size:21px;font-weight:800}.rw-modal-close{border:0;background:transparent;font-size:26px;color:#6b7280;cursor:pointer}.rw-modal-body{padding:22px}.rw-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.rw-form-group{margin-bottom:16px}.rw-label{display:block;font-size:13px;font-weight:700;margin-bottom:7px}.rw-required{color:#dc2626}.rw-optional{font-size:11px;color:#6b7280;margin-left:6px}.rw-input,.rw-textarea{width:100%;padding:11px 12px;border:1px solid ${inputBorderColor};border-radius:${Math.max((Number(borderRadius) || 8) - 2, 2)}px;background:${bgColor};color:${textColor};font:inherit;font-size:13px}.rw-textarea{height:88px;resize:none}.rw-stars{display:flex;gap:6px}.rw-star{font-size:28px;color:${starColor}}.rw-upload{border:1px dashed ${inputBorderColor};border-radius:${Number(borderRadius) || 8}px;padding:14px;color:#64748b;font-size:13px}.rw-consent{display:flex;gap:9px;align-items:flex-start;font-size:12px;color:#4b5563}.rw-modal-footer{display:flex;justify-content:flex-end;gap:10px;padding:15px 22px;border-top:1px solid ${borderColor}}.rw-submit-btn,.rw-cancel-btn{border-radius:${Number(borderRadius) || 8}px;padding:10px 22px;font-weight:700;cursor:pointer}.rw-submit-btn{background:${primaryColor};border:1px solid ${primaryColor};color:${buttonTextColor}}.rw-cancel-btn{background:transparent;border:1px solid ${inputBorderColor};color:#6b7280}.rw-success{margin:0 22px 20px;padding:11px 14px;border-radius:${Number(borderRadius) || 8}px;background:${successBgColor};color:${successTextColor};font-size:${Number(successFontSize) || 13}px;font-weight:700}.rw-error{margin:0 22px 20px;padding:11px 14px;border-radius:${Number(borderRadius) || 8}px;background:${errorBgColor};color:${errorTextColor};font-size:${Number(errorFontSize) || 13}px;font-weight:700}.below-grid{display:grid;grid-template-columns:repeat(3,minmax(160px,1fr));gap:106px;max-width:1134px;margin:36px auto 0;padding:0 45px}.below-card{height:190px;background:#f4f4f3}@media(max-width:760px){.preview-shell{padding:22px 16px 30px}.product-grid{grid-template-columns:1fr}.product-media{height:260px}.product-details{max-width:none}.rw-form-grid{grid-template-columns:1fr;gap:0}.below-grid{grid-template-columns:1fr;gap:18px;padding:0}}
</style>
</head>
<body>
<main class="preview-shell">
  <section class="product-grid">
    <div class="product-media"></div>
    <div class="product-details">
      <div class="skeleton-line"></div>
      <div class="price-row"><span class="price">100.00</span><span class="price-box"></span></div>
      <div class="quantity"><span>-</span><span>1</span><span>+</span></div>
      <div class="button-outline"></div>
      <div class="wr-button-wrap"><button class="review-widget-trigger-btn">${escapeHtml(buttonText)}</button></div>
    </div>
  </section>
  <section class="below-grid" aria-hidden="true"><div class="below-card"></div><div class="below-card"></div><div class="below-card"></div></section>
</main>
<div class="rw-overlay" style="display:${showModal ? "flex" : "none"}">
  <div class="rw-modal-container">
    <div class="rw-modal-header"><h3 class="rw-modal-title">${escapeHtml(modalTitle)}</h3><button class="rw-modal-close">&#215;</button></div>
    <div class="rw-modal-body">
      <div class="rw-form-grid">
        <div class="rw-form-group"><label class="rw-label">Your Name <span class="rw-required">*</span></label><input class="rw-input" value="Jane D." readonly></div>
        <div class="rw-form-group"><label class="rw-label">Email Address <span class="rw-required">*</span></label><input class="rw-input" value="jane@example.com" readonly></div>
      </div>
      ${showTitle ? `<div class="rw-form-group"><label class="rw-label">Review Title ${requireTitle ? `<span class="rw-required">*</span>` : `<span class="rw-optional">(optional)</span>`}</label><input class="rw-input" value="Absolutely love it!" readonly></div>` : ""}
      <div class="rw-form-group"><label class="rw-label">Rating <span class="rw-required">*</span></label><div class="rw-stars"><span class="rw-star">&#9733;</span><span class="rw-star">&#9733;</span><span class="rw-star">&#9733;</span><span class="rw-star">&#9733;</span><span class="rw-star" style="color:#d1d5db">&#9733;</span></div></div>
      <div class="rw-form-group"><label class="rw-label">Your Review <span class="rw-required">*</span></label><textarea class="rw-textarea" readonly>Really happy with this purchase. The quality is excellent and arrived quickly.</textarea></div>
      ${allowImages ? `<div class="rw-form-group"><label class="rw-label">Photos <span class="rw-optional">(optional, up to ${Number(maxImages) || 5})</span></label><div class="rw-upload">Drop images here or click to upload</div></div>` : ""}
      ${showVideoUrl ? `<div class="rw-form-group"><label class="rw-label">Video URL <span class="rw-optional">(optional)</span></label><input class="rw-input" placeholder="https://youtube.com/..." readonly></div>` : ""}
      ${requireConsent ? `<div class="rw-consent"><input type="checkbox" checked readonly><span>${escapeHtml(consentText)}</span></div>` : ""}
    </div>
    <div class="rw-modal-footer"><button class="rw-cancel-btn">${escapeHtml(cancelButtonText)}</button><button class="rw-submit-btn">${escapeHtml(submitButtonText)}</button></div>
    ${showSuccessMessage ? `<div class="rw-success">${escapeHtml(successMessage)}</div>` : ""}
    ${showErrorMessage ? `<div class="rw-error">${escapeHtml(errorMessage)}</div>` : ""}
  </div>
</div>
<script>(function(){function notify(){window.parent.postMessage({type:'resize',height:document.body.scrollHeight},'*')}window.addEventListener('load',notify);if(typeof ResizeObserver!=='undefined'){new ResizeObserver(notify).observe(document.body)}var c=document.querySelector('.rw-modal-close');if(c){c.addEventListener('click',function(){window.parent.postMessage({type:'spark:wr-close-modal'},'*')})}var b=document.querySelector('.review-widget-trigger-btn');if(b){b.addEventListener('click',function(){window.parent.postMessage({type:'spark:wr-open-modal'},'*')})}})();</script>
</body>
</html>`;
}
