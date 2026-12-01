import nodemailer from "nodemailer";
import { decryptSmtpPassword } from "@/utils/server/crypto";

export function buildSmtpTransport(shop) {
    if (!shop.smtpHost || !shop.smtpUser || !shop.smtpPass) return null;
    const decryptedPass = decryptSmtpPassword(shop.smtpPass);
    if (!decryptedPass) return null;
    const port = shop.smtpPort || 587;
    const encryption = shop.smtpEncryption || "STARTTLS";
    const secure = encryption === "SSL" || port === 465;
    return nodemailer.createTransport({
        host: shop.smtpHost,
        port,
        secure,
        requireTLS: encryption === "STARTTLS" && !secure,
        auth: { user: shop.smtpUser, pass: decryptedPass },
    });
}
