import { createCipheriv, createDecipheriv, randomBytes, createHash } from "crypto";
import { Buffer } from "buffer";

const ALGO = "aes-256-gcm";
const ENC_PREFIX = "enc:v1:";
const TOKEN_EXPIRY_DAYS = 30;

function getEncryptionKey() {
    const raw = process.env.EMAIL_SECRET_KEY;
    if (!raw) return null;
    const buf = Buffer.from(raw, "base64");
    if (buf.length !== 32) {
        console.warn("[crypto] EMAIL_SECRET_KEY must be 32 bytes base64-encoded. Encryption disabled.");
        return null;
    }
    return buf;
}

/**
 * Encrypt an SMTP password for storage.
 * Falls back to plaintext if EMAIL_SECRET_KEY is not set.
 */
export function encryptSmtpPassword(plaintext) {
    if (!plaintext) return plaintext;
    const key = getEncryptionKey();
    if (!key) {
        console.warn("[crypto] EMAIL_SECRET_KEY not set — SMTP password stored in plaintext.");
        return plaintext;
    }
    const iv = randomBytes(12);
    const cipher = createCipheriv(ALGO, key, iv);
    const encrypted = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
    const tag = cipher.getAuthTag();
    return `${ENC_PREFIX}${iv.toString("hex")}:${tag.toString("hex")}:${encrypted.toString("hex")}`;
}

/**
 * Decrypt a stored SMTP password.
 * Handles both encrypted (enc:v1:...) and legacy plaintext formats.
 */
export function decryptSmtpPassword(stored) {
    if (!stored) return stored;
    if (!stored.startsWith(ENC_PREFIX)) return stored; // legacy plaintext — return as-is
    const key = getEncryptionKey();
    if (!key) {
        console.error("[crypto] EMAIL_SECRET_KEY not set — cannot decrypt SMTP password.");
        return null;
    }
    try {
        const rest = stored.slice(ENC_PREFIX.length);
        const parts = rest.split(":");
        if (parts.length !== 3) throw new Error("Malformed ciphertext");
        const [ivHex, tagHex, cipherHex] = parts;
        const iv = Buffer.from(ivHex, "hex");
        const tag = Buffer.from(tagHex, "hex");
        const cipherBuf = Buffer.from(cipherHex, "hex");
        const decipher = createDecipheriv(ALGO, key, iv);
        decipher.setAuthTag(tag);
        return decipher.update(cipherBuf).toString("utf8") + decipher.final("utf8");
    } catch (err) {
        console.error("[crypto] Failed to decrypt SMTP password:", err.message);
        return null;
    }
}

/**
 * Generate a cryptographically random 32-byte hex token (64 chars).
 * Store the hash in the DB; put the raw token in the email link.
 */
export function generateToken() {
    return randomBytes(32).toString("hex");
}

/**
 * SHA-256 hash a raw token for DB storage/lookup.
 */
export function hashToken(token) {
    return createHash("sha256").update(token).digest("hex");
}

/**
 * Compute the expiry date for a review request token.
 */
export function tokenExpiryDate() {
    return new Date(Date.now() + TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000);
}
