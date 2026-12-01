export function safeParseJson(str) {
    try {
        return JSON.parse(str);
    } catch {
        return null;
    }
}

export function jsonResponse(data, status = 200) {
    return new Response(JSON.stringify(data), {
        status,
        headers: { "Content-Type": "application/json" },
    });
}

export function requireShop(session) {
    if (!session?.shop) throw new Error("Missing shop in session");
    return session.shop;
}
