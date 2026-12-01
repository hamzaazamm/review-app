(function() {
  if (window.SparkFloatingReviewTabRuntimeRequested) return;
  window.SparkFloatingReviewTabRuntimeRequested = true;
  var current = document.currentScript || document.querySelector('script[src*="floating-review-tab.js"]');
  if (!current || !current.src) return;
  var runtime = document.createElement('script');
  runtime.src = current.src.replace('floating-review-tab.js', 'floating-review-tab-runtime.js');
  runtime.async = true;
  document.head.appendChild(runtime);
})();
