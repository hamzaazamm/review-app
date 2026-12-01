const MOCK_REVIEWS = [
  {
    name: "Sarah M.",
    rating: 5,
    title: "Absolutely love this product!",
    comment: "This exceeded all my expectations. The quality is outstanding and it arrived faster than expected.",
    date: "Jan 15, 2025",
    verified: true,
    productTitle: "Signature Hoodie",
    mediaUrls: ["image-1", "image-2"],
    url: "https://example.com/review-video",
    publicReply: "Thank you for the thoughtful review.",
  },
  {
    name: "James T.",
    rating: 4,
    title: "Great value for the price",
    comment: "Really solid product overall. Does exactly what it claims and looks great in person.",
    date: "Jan 10, 2025",
    verified: true,
    productTitle: "Canvas Tote",
    mediaUrls: [],
    publicReply: null,
  },
  {
    name: "Elena R.",
    rating: 5,
    title: "Best purchase this year",
    comment: "The attention to detail is impressive and customer support was very helpful.",
    date: "Dec 28, 2024",
    verified: false,
    productTitle: "Desk Lamp",
    mediaUrls: ["image-3"],
    url: "https://example.com/customer-video",
    publicReply: null,
  },
  {
    name: "Ali K.",
    rating: 5,
    title: "Clean design and solid quality",
    comment: "The product feels premium and the details are exactly as shown in the store photos.",
    date: "Dec 18, 2024",
    verified: true,
    productTitle: "Everyday Backpack",
    mediaUrls: ["image-4"],
    publicReply: "Thanks Ali, glad it worked well for you.",
  },
  {
    name: "Atif R.",
    rating: 4,
    title: "Very useful after a week",
    comment: "I have been using it daily and it has held up well. The size and finish are both good.",
    date: "Dec 12, 2024",
    verified: true,
    productTitle: "Travel Organizer",
    mediaUrls: [],
    publicReply: null,
  },
  {
    name: "Maya P.",
    rating: 5,
    title: "Exactly what I needed",
    comment: "Simple, durable, and easy to use. I would buy this again without hesitation.",
    date: "Nov 30, 2024",
    verified: false,
    productTitle: "Desk Mat",
    mediaUrls: ["image-5", "image-6"],
    publicReply: null,
  },
  {
    name: "Noah B.",
    rating: 3,
    title: "Good but not perfect",
    comment: "The product is good overall, but shipping took longer than expected.",
    date: "Nov 22, 2024",
    verified: true,
    productTitle: "Wireless Stand",
    mediaUrls: [],
    publicReply: "We appreciate the feedback and are working on faster delivery.",
  },
  {
    name: "Priya S.",
    rating: 5,
    title: "Beautiful finish",
    comment: "The color and texture look even better in person. Packaging was neat too.",
    date: "Nov 14, 2024",
    verified: true,
    productTitle: "Ceramic Mug",
    mediaUrls: ["image-7"],
    publicReply: null,
  },
  {
    name: "Omar H.",
    rating: 4,
    title: "Reliable purchase",
    comment: "Everything works as expected. The material feels strong and the fit is accurate.",
    date: "Nov 7, 2024",
    verified: false,
    productTitle: "Laptop Sleeve",
    mediaUrls: [],
    publicReply: null,
  },
  {
    name: "Lina W.",
    rating: 5,
    title: "Fast delivery and great support",
    comment: "Support answered my question quickly and the product arrived earlier than promised.",
    date: "Oct 29, 2024",
    verified: true,
    productTitle: "Minimal Wallet",
    mediaUrls: ["image-8"],
    publicReply: "Happy to help, Lina.",
  },
];

function starsHtml(rating, starColor, size = 18) {
  let html = "";
  for (let i = 1; i <= 5; i += 1) {
    html += `<span style="color:${rating >= i ? starColor : "#d1d5db"};font-size:${size}px;line-height:1;">&#9733;</span>`;
  }
  return html;
}

function imageHtml(showImages, review) {
  if (!showImages || !review.mediaUrls?.length) return "";
  return `<div class="rw-media-row">${review.mediaUrls
    .map(() => `<div class="rw-media-thumb"></div>`)
    .join("")}</div>`;
}

function videoHtml(review) {
  if (!review.url) return "";
  return `<a class="rw-video-link" href="${review.url}" target="_blank" rel="noopener noreferrer">Watch video</a>`;
}

export function buildReviewsWidgetHtml(styles, behavior) {
  const {
    starColor = "#f5a623",
    primaryColor = "#008060",
    textColor = "#1a1a1a",
    bgColor = "#ffffff",
    borderColor = "#e1e3e5",
    borderRadius = 8,
  } = styles;

  const {
    widgetTitle = "Customer Reviews",
    layout = "carousel",
    fontFamily = "inherit",
    showRatingSummary = true,
    showRatingBreakdown = true,
    showSearch = true,
    showFilters = true,
    showSort = true,
    showPagination = true,
    showCarouselArrows = true,
    showReviewerName = true,
    showReviewTitle = true,
    showReviewBody = true,
    showDates = true,
    showVerified = true,
    showImages = true,
    showPublicReply = true,
    showProductBadge = true,
    emptyStateMessage = "No reviews yet.",
    cardStyle = "cards",
    cardsPerRow = 3,
    cardSpacing = 20,
    defaultSort = "newest",
    defaultRatingFilter = "",
  } = behavior;
  const safeCardsPerRow = layout === "list" ? 1 : Math.min(Math.max(Number(cardsPerRow) || 3, 1), 4);
  const safeReviewsPerPage = Math.min(Math.max(Number(behavior.reviewsPerPage) || 3, 1), 24);
  const filteredReviews = defaultRatingFilter
    ? MOCK_REVIEWS.filter((review) => review.rating === Number(defaultRatingFilter))
    : [...MOCK_REVIEWS];
  const sortedReviews = filteredReviews.sort((a, b) => {
    if (defaultSort === "oldest") return new Date(a.date) - new Date(b.date);
    if (defaultSort === "highest") return b.rating - a.rating;
    if (defaultSort === "lowest") return a.rating - b.rating;
    return new Date(b.date) - new Date(a.date);
  });
  const visibleReviews = sortedReviews.slice(0, safeReviewsPerPage);
  const totalPages = Math.max(1, Math.ceil(sortedReviews.length / safeReviewsPerPage));

  const mockAvg = 4.7;
  const mockTotal = 124;
  const breakdown = [
    { star: 5, count: 78 },
    { star: 4, count: 31 },
    { star: 3, count: 9 },
    { star: 2, count: 4 },
    { star: 1, count: 2 },
  ];

  function renderCard(review) {
    const verified = showVerified && review.verified ? `<span class="rw-verified">Verified Review</span>` : "";
    const product = showProductBadge ? `<span class="rw-product">${review.productTitle}</span>` : "";
    const reply = showPublicReply && review.publicReply
      ? `<div class="rw-reply"><strong>Store reply</strong><p>${review.publicReply}</p></div>`
      : "";
    return `<article class="rw-card rw-card-${cardStyle}">
      <div class="rw-card-stars">${starsHtml(review.rating, starColor)}</div>
      <div class="rw-card-meta">
        ${showReviewerName ? `<strong>${review.name}</strong>` : ""}
        ${verified}
      </div>
      <div class="rw-card-submeta">
        ${showDates ? `<span>${review.date}</span>` : ""}
        ${product}
      </div>
      ${showReviewTitle ? `<h3>${review.title}</h3>` : ""}
      ${showReviewBody ? `<p class="rw-comment">${review.comment}</p>` : ""}
      ${imageHtml(showImages, review)}
      ${videoHtml(review)}
      ${reply}
    </article>`;
  }

  const isCarousel = layout === "carousel";

  // Carousel: all cards in one scrollable row (arrows navigate). Grid/list: paginate.
  const listContent = sortedReviews.length === 0
    ? `<div style="padding:12px;color:#6b7280">${emptyStateMessage}</div>`
    : isCarousel
      ? visibleReviews.map(renderCard).join("")
      : Array.from({ length: totalPages }, (_, i) => {
          const pageReviews = sortedReviews.slice(i * safeReviewsPerPage, (i + 1) * safeReviewsPerPage);
          return `<div data-pg="${i + 1}" style="${i === 0 ? "" : "display:none"}">${pageReviews.map(renderCard).join("")}</div>`;
        }).join("");

  const breakdownHtml = breakdown.map((item) => {
    const pct = Math.round((item.count / mockTotal) * 100);
    return `<div class="rw-breakdown-row">
      <span>${item.star} &#9733;</span>
      <div class="rw-breakdown-track"><div style="width:${pct}%"></div></div>
      <span>${item.count}</span>
    </div>`;
  }).join("");

  const controlsHtml = showSearch || showFilters || showSort
    ? `<div class="rw-controls">
        ${showSearch ? `<div class="rw-search">Search reviews...</div>` : ""}
        ${showFilters ? `<button>${defaultRatingFilter ? `${defaultRatingFilter} stars` : "All ratings"}</button>` : ""}
        ${showSort ? `<select><option>${defaultSort === "oldest" ? "Oldest" : defaultSort === "highest" ? "Highest rated" : defaultSort === "lowest" ? "Lowest rated" : "Newest"}</option></select>` : ""}
      </div>`
    : "";
  const carouselPrev = isCarousel && showCarouselArrows
    ? `<button class="rw-arrow" data-arrow="prev" aria-label="Previous reviews">&#8249;</button>`
    : "";
  const carouselNext = isCarousel && showCarouselArrows
    ? `<button class="rw-arrow" data-arrow="next" aria-label="Next reviews">&#8250;</button>`
    : "";
  const paginationHtml = !isCarousel && showPagination && totalPages > 1
    ? `<div class="rw-pagination">${Array.from({ length: totalPages }, (_, index) => (
        `<button class="rw-page${index === 0 ? " active" : ""}" data-page="${index + 1}">${index + 1}</button>`
      )).join("")}</div>`
    : "";

  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
* { box-sizing: border-box; }
body { margin: 0; background: #f4f5f6; font-family: ${fontFamily}, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
.rw-widget {
  --rw-star: ${starColor};
  --rw-primary: ${primaryColor};
  --rw-text: ${textColor};
  --rw-bg: ${bgColor};
  --rw-border: ${borderColor};
  --rw-radius: ${borderRadius}px;
  color: var(--rw-text);
  background: var(--rw-bg);
  padding: 24px;
}
.rw-header { display:flex; justify-content:space-between; gap:20px; align-items:flex-start; margin-bottom:20px; }
.rw-header h2 { margin:0 0 8px; font-size:24px; line-height:1.2; }
.rw-summary { display:flex; align-items:center; gap:14px; padding:14px 16px; border:1px solid var(--rw-border); border-radius:var(--rw-radius); background:#fff; }
.rw-score { font-size:36px; font-weight:800; }
.rw-total { color:#6b7280; font-size:13px; margin-top:4px; }
.rw-breakdown { border:1px solid var(--rw-border); border-radius:var(--rw-radius); padding:14px; margin-bottom:18px; background:#fff; }
.rw-breakdown-row { display:grid; grid-template-columns:52px 1fr 36px; gap:10px; align-items:center; margin-bottom:8px; font-size:13px; }
.rw-breakdown-row:last-child { margin-bottom:0; }
.rw-breakdown-track { height:8px; border-radius:999px; background:#e5e7eb; overflow:hidden; }
.rw-breakdown-track div { height:100%; background:var(--rw-primary); }
.rw-controls { display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-bottom:18px; }
.rw-controls button, .rw-controls select, .rw-search { border:1px solid var(--rw-border); background:#fff; border-radius:999px; padding:9px 14px; font-size:13px; color:#374151; }
.rw-search { flex:1; min-width:180px; color:#9ca3af; }
.rw-list-wrap { position:relative; }
.rw-list-wrap.carousel.has-arrows { display:grid; grid-template-columns:40px minmax(0, 1fr) 40px; gap:12px; align-items:center; }
.rw-list { display:grid; gap:${cardSpacing}px; }
.rw-list.grid { grid-template-columns:repeat(${safeCardsPerRow}, minmax(0, 1fr)); }
.rw-list.carousel { display:flex; overflow-x:auto; scroll-snap-type:x mandatory; scrollbar-width:none; }
.rw-list.carousel::-webkit-scrollbar { display:none; }
.rw-list.carousel .rw-card { flex:0 0 calc((100% / ${safeCardsPerRow}) - ${cardSpacing}px); min-width:220px; scroll-snap-align:start; }
.rw-list.list { grid-template-columns:1fr; }
.rw-arrow { width:36px; height:36px; border:none; border-radius:999px; background:var(--rw-primary); color:#fff; font-size:24px; line-height:1; cursor:pointer; box-shadow:0 8px 18px rgba(0,0,0,.16); }
.rw-card { background:#fff; border:1px solid var(--rw-border); border-radius:var(--rw-radius); padding:18px; }
.rw-card-minimal { border-color:transparent; border-bottom-color:var(--rw-border); border-radius:0; }
.rw-card-bordered { border-width:2px; }
.rw-card-stars { display:flex; gap:2px; margin-bottom:10px; }
.rw-card-meta, .rw-card-submeta { display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; color:#6b7280; font-size:13px; margin-bottom:8px; }
.rw-verified { color:#047857; background:#ecfdf5; border-radius:999px; padding:2px 8px; font-size:11px; font-weight:700; }
.rw-product { color:var(--rw-primary); }
.rw-card h3 { margin:8px 0 6px; font-size:16px; }
.rw-comment { margin:0; color:#4b5563; line-height:1.5; font-size:14px; }
.rw-media-row { display:flex; gap:8px; margin-top:12px; }
.rw-media-thumb { width:54px; height:54px; border-radius:8px; background:linear-gradient(135deg,#e5e7eb,#cbd5e1); }
.rw-video-link { display:inline-flex; margin-top:12px; color:var(--rw-primary); font-size:13px; font-weight:700; text-decoration:none; }
.rw-video-link:hover { text-decoration:underline; }
.rw-reply { margin-top:12px; padding:10px 12px; border-left:3px solid var(--rw-primary); background:#f8fafc; border-radius:0 8px 8px 0; }
.rw-reply p { margin:4px 0 0; color:#4b5563; font-size:13px; }
.rw-pagination { display:flex; justify-content:center; gap:6px; margin-top:18px; }
.rw-page { width:28px; height:28px; display:flex; align-items:center; justify-content:center; border-radius:999px; background:#fff; border:1px solid var(--rw-border); font-size:12px; cursor:pointer; }
.rw-page.active { background:var(--rw-primary); border-color:var(--rw-primary); color:#fff; }
[data-pg] { display:contents; }
@media (max-width: 760px) { .rw-header { flex-direction:column; } .rw-list.grid { grid-template-columns:1fr; } .rw-list-wrap.carousel.has-arrows { grid-template-columns:32px minmax(0, 1fr) 32px; gap:8px; } .rw-arrow { width:32px; height:32px; } .rw-list.carousel .rw-card { flex-basis:85%; } }
</style>
</head>
<body>
<section class="rw-widget">
  <div class="rw-header">
    <div>
      <h2>${widgetTitle}</h2>
      ${showRatingSummary ? `<div>${starsHtml(mockAvg, starColor, 18)}</div>` : ""}
    </div>
    ${showRatingSummary ? `<div class="rw-summary"><div class="rw-score">${mockAvg.toFixed(1)}</div><div><div>${starsHtml(mockAvg, starColor, 15)}</div><div class="rw-total">Based on ${mockTotal} reviews</div></div></div>` : ""}
  </div>
  ${showRatingBreakdown ? `<div class="rw-breakdown">${breakdownHtml}</div>` : ""}
  ${controlsHtml}
  <div class="rw-list-wrap ${layout}${isCarousel && showCarouselArrows ? " has-arrows" : ""}">${carouselPrev}<div class="rw-list ${layout}">${listContent}</div>${carouselNext}</div>
  ${paginationHtml}
</section>
<script>
(function(){
  function notify(){ window.parent.postMessage({ type:'resize', height: document.body.scrollHeight }, '*'); }
  window.addEventListener('load', notify);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(notify).observe(document.body);

  var list = document.querySelector('.rw-list');
  var prevBtn = document.querySelector('[data-arrow="prev"]');
  var nextBtn = document.querySelector('[data-arrow="next"]');
  if (prevBtn && list) prevBtn.addEventListener('click', function() { list.scrollBy({ left: -list.clientWidth, behavior: 'smooth' }); });
  if (nextBtn && list) nextBtn.addEventListener('click', function() { list.scrollBy({ left: list.clientWidth, behavior: 'smooth' }); });

  var pagination = document.querySelector('.rw-pagination');
  if (pagination) {
    pagination.addEventListener('click', function(e) {
      var btn = e.target.closest('[data-page]');
      if (!btn) return;
      var page = parseInt(btn.dataset.page, 10);
      document.querySelectorAll('[data-pg]').forEach(function(el) {
        el.style.display = parseInt(el.dataset.pg, 10) === page ? '' : 'none';
      });
      pagination.querySelectorAll('[data-page]').forEach(function(b) {
        b.classList.toggle('active', parseInt(b.dataset.page, 10) === page);
      });
      notify();
    });
  }
})();
</script>
</body>
</html>`;
}
