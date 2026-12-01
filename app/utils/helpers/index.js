export function formatDate(date) {
    return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(new Date(date));
}

export function clampRating(rating) {
    return Math.min(5, Math.max(1, Number(rating)));
}

export function truncate(str, maxLength = 100) {
    if (!str || str.length <= maxLength) return str;
    return `${str.slice(0, maxLength)}...`;
}

export function gidToId(gid = "") {
    return gid.split("/").pop();
}

export function idToGid(id) {
    return `gid://shopify/Product/${id}`;
}
