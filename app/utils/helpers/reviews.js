export function sourceLabel(review) {
    if (review.importedFrom) return review.importedFrom;
    return review.source || "organic";
}
