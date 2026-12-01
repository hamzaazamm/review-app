const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateReviewPayload({ name, email, rating, title, comment }) {
    const errors = {};
    if (!name?.trim()) errors.name = "Name is required";
    if (!email?.trim()) errors.email = "Email is required";
    else if (!EMAIL_RE.test(email)) errors.email = "Invalid email format";
    if (!title?.trim()) errors.title = "Title is required";
    if (!comment?.trim()) errors.comment = "Comment is required";

    const ratingNum = parseInt(rating, 10);
    if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
        errors.rating = "Rating must be between 1 and 5";
    }

    return errors;
}

export function validateRequired(data, requiredFields) {
    const errors = {};
    for (const field of requiredFields) {
        if (!data[field]?.toString().trim()) {
            errors[field] = `${field} is required`;
        }
    }
    return errors;
}
