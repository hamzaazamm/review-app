(function() {
  if (window.SparkReviewsWidgetRuntimeRequested) return;
  window.SparkReviewsWidgetRuntimeRequested = true;
  var current = document.currentScript || document.querySelector('script[src*="reviews-widget.js"]');
  if (!current || !current.src) return;
  var runtime = document.createElement('script');
  runtime.src = current.src.replace('reviews-widget.js', 'reviews-widget-runtime.js');
  runtime.async = true;
  document.head.appendChild(runtime);
})();