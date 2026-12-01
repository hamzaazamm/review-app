const isDev = process.env.NODE_ENV !== "production";

export const logger = {
    info(message, meta = {}) {
        if (isDev) console.log(`[INFO] ${message}`, meta);
    },
    warn(message, meta = {}) {
        console.warn(`[WARN] ${message}`, meta);
    },
    error(message, meta = {}) {
        console.error(`[ERROR] ${message}`, meta);
    },
};
