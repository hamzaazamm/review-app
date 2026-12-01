(function() {
  if (window.SparkWriteReviewRuntimeRequested) return;
  window.SparkWriteReviewRuntimeRequested = true;
  var current = document.currentScript || document.querySelector('script[src*="write-review.js"]');
  if (!current || !current.src) return;
  var runtime = document.createElement('script');
  runtime.src = current.src.replace('write-review.js', 'write-review-runtime.js');
  runtime.async = true;
  document.head.appendChild(runtime);
})();