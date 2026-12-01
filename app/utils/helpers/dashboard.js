export function formatReviewDate(value) {
    return new Date(value).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
    });
}

export function formatFullDate(value) {
    return new Date(value).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

export function buildRatingStars(rating) {
    return `${"\u2605".repeat(rating)}${"\u2606".repeat(5 - rating)}`;
}
