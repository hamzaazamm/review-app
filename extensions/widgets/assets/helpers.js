window.SparkReviewsHelpers = window.SparkReviewsHelpers || {
  escapeHtml: function(value) {
    if (!value) return '';
    return String(value).replace(/[&<>"']/g, function(char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[char];
    });
  },
  formatDate: function(value) {
    if (!value) return '';
    return new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  },
  buildQuery: function(params) {
    var query = new URLSearchParams();
    Object.keys(params || {}).forEach(function(key) {
      if (params[key] !== undefined && params[key] !== null && params[key] !== '') query.set(key, params[key]);
    });
    return query.toString();
  }
};
