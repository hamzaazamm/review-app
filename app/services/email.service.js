import db from "@/db.server";
import { shopNotificationSettingsRepository } from "@/repositories/shop-notification-settings.repository";
import { emailQueueRepository } from "@/repositories/email-queue.repository";
import { reviewRequestRepository } from "@/repositories/review-request.repository";
import { emailTemplateService } from "@/services/email-template.service";
import { EMAIL_TEMPLATE_SAMPLE_VARIABLES } from "@/utils/constants/emailTemplateModal";
import { generateToken, hashToken, tokenExpiryDate } from "@/utils/server/crypto";
import { buildSmtpTransport } from "@/utils/server/smtp";
import { getAdminNotifConfigForShop, getActiveNotifEmails } from "@/utils/helpers/notifications";

// ---------------------------------------------------------------------------
// HTML helpers
// ---------------------------------------------------------------------------

function buildProductsHtml(products) {
    if (!products || products.length === 0) return "your recent purchase";
    return products
        .map((p) =>
            p.reviewLink
                ? `<a href="${p.reviewLink}" style="color: inherit;">${p.title || p.handle}</a>`
                : p.title || p.handle || "Product"
        )
        .join(", ");
}

function buildClickTrackLink(shopDomain, rawToken) {
    return `https://${shopDomain}/apps/spark-reviews-widget?type=click&token=${encodeURIComponent(rawToken)}`;
}

function buildScheduledAt(amount, unit = "days") {
    const safeAmount = Math.max(0, Number(amount) || 0);
    const multiplier = unit === "hours" ? 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
    return new Date(Date.now() + safeAmount * multiplier);
}

const REMINDER_CASCADE = {
    review_request: {
        nextType: "reminder",
        enabledKey: "emailReminderEnabled",
        daysKey: "emailReminderDays",
        unitKey: "emailReminderUnit",
        defaultDays: 7,
    },
    reminder: {
        nextType: "reminder_2",
        enabledKey: "emailReminder2Enabled",
        daysKey: "emailReminder2Days",
        unitKey: "emailReminder2Unit",
        defaultDays: 14,
    },
    reminder_2: {
        nextType: "reminder_3",
        enabledKey: "emailReminder3Enabled",
        daysKey: "emailReminder3Days",
        unitKey: "emailReminder3Unit",
        defaultDays: 21,
    },
};

async function queueNextReminderIfNeeded(shop, row) {
    const cascade = REMINDER_CASCADE[row.type];
    if (!cascade) return;
    if (!shop[cascade.enabledKey]) return;
    if (!row.requestIds?.length) return;

    const alreadyQueued = await db.emailQueue.findFirst({
        where: {
            shopDomain: shop.shopDomain,
            orderId: row.orderId,
            type: cascade.nextType,
            status: { in: ["pending", "processing", "sent"] },
        },
        select: { id: true },
    });
    if (alreadyQueued) return;

    const days = shop[cascade.daysKey] ?? cascade.defaultDays;
    const unit = shop[cascade.unitKey] || "days";
    const scheduledAt = buildScheduledAt(days, unit);

    await emailQueueRepository.enqueue({
        shopDomain: shop.shopDomain,
        type: cascade.nextType,
        toEmail: row.toEmail,
        toName: row.toName,
        orderId: row.orderId,
        orderName: row.orderName,
        trigger: row.trigger,
        productIds: row.productIds,
        productsJson: row.productsJson,
        scheduledAt,
        requestIds: row.requestIds,
    });
}

// ---------------------------------------------------------------------------
// Single queue row sender
// ---------------------------------------------------------------------------

async function sendRow(transport, shop, row, notifSettings) {
    try {
        // Template resolved at send time (not queue time) — allows merchants to update
        // templates without re-queuing. The currently selected template is always used.
        const template = row.type === "review_request"
            ? await emailTemplateService.getSelectedReviewRequestTemplate(shop.shopDomain)
            : await emailTemplateService.getTemplate(shop.shopDomain, row.type);
        if (!template || !template.isActive) {
            await emailQueueRepository.markFailed(row.id, "Template inactive or missing", row.attempts + 1, row.maxAttempts);
            // Mark linked ReviewRequests as skipped
            if (row.requestIds?.length) {
                await Promise.allSettled(
                    row.requestIds.map((rid) => reviewRequestRepository.markFailed(rid, "Template inactive"))
                );
            }
            return;
        }

        let products = row.productsJson ? JSON.parse(row.productsJson) : [];

        if (row.type === "reminder" && row.requestIds?.length) {
            const requests = await reviewRequestRepository.findManyByIds(shop.shopDomain, row.requestIds);
            const activeRequests = requests.filter((request) =>
                ["sent", "viewed", "clicked"].includes(request.status) && new Date(request.expiresAt) > new Date()
            );
            if (activeRequests.length === 0) {
                await emailQueueRepository.markSent(row.id);
                return;
            }
            const activeProductIds = new Set(activeRequests.map((request) => request.productId));
            products = products.filter((product) => activeProductIds.has(String(product.id)));
        }

        // Build review links — products in productsJson carry reviewLink when coming from new flow
        const firstReviewLink =
            products.find((p) => p.reviewLink)?.reviewLink ||
            (products[0]?.handle
                ? `https://${shop.shopDomain}/products/${products[0].handle}?review_token=${row.id}`
                : `https://${shop.shopDomain}`);

        // Build open-tracking pixel URL (reuses first product's raw token, changes type=click→type=open)
        const openTrackUrl = products.find((p) => p.reviewLink)?.reviewLink
            ?.replace("type=click", "type=open") ?? null;

        const vars = {
            customer_name: row.toName || "Customer",
            shop_name: shop.shopName || shop.shopDomain,
            order_name: row.orderName || row.orderId || "",
            products: buildProductsHtml(products),
            product_name: products[0]?.title || products[0]?.handle || "your recent purchase",
            product_variant: products[0]?.variantTitle || "",
            product_image_url: products[0]?.imageUrl || EMAIL_TEMPLATE_SAMPLE_VARIABLES.product_image_url,
            review_link: firstReviewLink,
            logo_url: template.logoUrl || shop.emailLogoUrl || "",
            primary_color: template.primaryColor || template.accentColor || shop.emailPrimaryColor || "#000000",
            accent_color: template.accentColor || template.primaryColor || shop.emailPrimaryColor || "#000000",
            star_color: template.starColor || "#f59e0b",
            cta_text: template.ctaText || shop.emailCtaText || "Write a Review",
        };

        if (row.type === "coupon" && products.length > 0) {
            vars.coupon_code = products[0].coupon_code || "";
            vars.coupon_discount = String(products[0].coupon_discount || "");
        }

        const { subject, bodyHtml } = emailTemplateService.renderTemplate(template, vars);

        const notifConfig = getAdminNotifConfigForShop(notifSettings);
        const bccEmails = notifConfig.notifCopyToCustomerEmail
            ? getActiveNotifEmails(notifConfig.email1, notifConfig.email2, notifConfig.email3)
            : [];

        // Auto-inject 1×1 open-tracking pixel before </body> (invisible to customer)
        let finalHtml = bodyHtml;
        if (openTrackUrl) {
            const pixel = `<img src="${openTrackUrl}" width="1" height="1" style="display:block;width:1px;height:1px;border:0;padding:0;margin:0;" alt="" />`;
            finalHtml = bodyHtml.includes("</body>")
                ? bodyHtml.replace("</body>", `${pixel}</body>`)
                : bodyHtml + pixel;
        }

        await transport.sendMail({
            from: `"${shop.smtpFromName || shop.shopName || "Reviews"}" <${shop.smtpFromEmail || shop.smtpUser}>`,
            to: row.toEmail,
            subject,
            html: finalHtml,
            ...(bccEmails.length > 0 && { bcc: bccEmails.join(", ") }),
        });

        await emailQueueRepository.markSent(row.id);

        // Mark linked ReviewRequests as sent
        if (row.type === "review_request" && row.requestIds?.length) {
            await Promise.allSettled(
                row.requestIds.map((rid) => reviewRequestRepository.markSent(rid, row.id))
            );
        }

        await queueNextReminderIfNeeded(shop, row);
    } catch (err) {
        console.error(`[emailService] Failed to send queue row ${row.id}:`, err.message);
        const newAttempts = row.attempts + 1;
        await emailQueueRepository.markFailed(row.id, err.message, newAttempts, row.maxAttempts);

        // If permanently failed (all retries exhausted), mark ReviewRequests as failed too
        if (newAttempts >= (row.maxAttempts ?? 3) && row.requestIds?.length) {
            await Promise.allSettled(
                row.requestIds.map((rid) => reviewRequestRepository.markFailed(rid, err.message))
            );
        }
    }
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export const emailService = {
    /**
     * Queue a review request for an order.
     * Generates per-product ReviewRequest tokens, respects max products and skip-reviewed settings.
     * Called from the orders.fulfilled webhook (only when emailSchedulingEnabled).
     */
    async queueReviewRequest({
        shopDomain,
        orderId,
        orderName,
        customerEmail,
        customerName,
        products,
        trigger,
        delayDays,
        delayAmount,
        delayUnit = "days",
        maxProductsPerOrder,
        skipReviewedProducts,
        requestScope = "order",
    }) {
        // Idempotency: skip if already queued/sent for this order
        const alreadyQueued = await emailQueueRepository.hasSentForOrder(shopDomain, orderId);
        if (alreadyQueued) {
            console.log(`[emailService.queueReviewRequest] skipped: already queued`, { shopDomain, orderId });
            return null;
        }

        const delay = typeof delayAmount === "number"
            ? delayAmount
            : typeof delayDays === "number"
                ? delayDays
                : 14;
        const maxProducts = typeof maxProductsPerOrder === "number" ? maxProductsPerOrder : 5;
        const skipReviewed = skipReviewedProducts !== false;
        const scheduledAt = buildScheduledAt(delay, delayUnit);
        const expiresAt = tokenExpiryDate();

        // Filter and limit products
        let eligibleProducts = products.slice(0, maxProducts);

        if (skipReviewed && eligibleProducts.length > 0) {
            const reviewedChecks = await Promise.all(
                eligibleProducts.map((p) =>
                    reviewRequestRepository.hasReviewedForProduct(shopDomain, customerEmail, String(p.id))
                )
            );
            eligibleProducts = eligibleProducts.filter((_, idx) => !reviewedChecks[idx]);
        }

        if (eligibleProducts.length === 0) {
            console.log(`[emailService.queueReviewRequest] skipped: no eligible products`, {
                shopDomain,
                orderId,
                totalProducts: products.length,
                afterLimit: products.slice(0, maxProducts).length,
                skipReviewed,
            });
            return null;
        }

        // Generate a secure token per product
        const requestsData = eligibleProducts.map((p) => {
            const rawToken = generateToken();
            const tokenHash = hashToken(rawToken);
            const reviewLink = buildClickTrackLink(shopDomain, rawToken);
            return {
                shopDomain,
                orderId: String(orderId),
                orderName,
                trigger: trigger || null,
                customerEmail: customerEmail.toLowerCase(),
                customerName,
                productId: String(p.id),
                productTitle: p.title || null,
                productHandle: p.handle || null,
                productImageUrl: p.imageUrl || null,
                tokenHash,
                expiresAt,
                status: "pending",
                // Keep rawToken and reviewLink local — never persisted
                _rawToken: rawToken,
                _reviewLink: reviewLink,
            };
        });

        // Persist ReviewRequests (without _private fields)
        const dbData = requestsData.map((request) => ({
            shopDomain: request.shopDomain,
            orderId: request.orderId,
            orderName: request.orderName,
            trigger: request.trigger,
            customerEmail: request.customerEmail,
            customerName: request.customerName,
            productId: request.productId,
            productTitle: request.productTitle,
            productHandle: request.productHandle,
            tokenHash: request.tokenHash,
            expiresAt: request.expiresAt,
            status: request.status,
        }));
        await reviewRequestRepository.createMany(dbData);

        // Re-fetch to get assigned IDs — desc order, so first seen = newest
        const saved = await reviewRequestRepository.findByShopAndOrder(shopDomain, String(orderId));
        const idMap = {};
        for (const req of saved) {
            if (!idMap[req.productId]) idMap[req.productId] = req.id;
        }

        const buildProductPayload = (request) => ({
            id: request.productId,
            title: request.productTitle,
            handle: request.productHandle,
            imageUrl: request.productImageUrl,
            reviewLink: request._reviewLink,
        });

        if (requestScope === "product") {
            const queueRows = await Promise.all(
                requestsData.map((request) =>
                    emailQueueRepository.enqueue({
                        shopDomain,
                        type: "review_request",
                        toEmail: customerEmail,
                        toName: customerName,
                        orderId: String(orderId),
                        orderName,
                        trigger: trigger || null,
                        productIds: [request.productId],
                        productsJson: JSON.stringify([buildProductPayload(request)]),
                        scheduledAt,
                        requestIds: [idMap[request.productId]].filter(Boolean),
                    })
                )
            );
            return queueRows[0] ?? null;
        }

        const productsForEmail = requestsData.map(buildProductPayload);
        const requestIds = requestsData.map((r) => idMap[r.productId]).filter(Boolean);

        return emailQueueRepository.enqueue({
            shopDomain,
            type: "review_request",
            toEmail: customerEmail,
            toName: customerName,
            orderId: String(orderId),
            orderName,
            trigger: trigger || null,
            productIds: eligibleProducts.map((p) => String(p.id)),
            productsJson: JSON.stringify(productsForEmail),
            scheduledAt,
            requestIds,
        });
    },

    async queueCouponEmail({ shopDomain, reviewId, customerEmail, customerName, couponCode, couponDiscount }) {
        return emailQueueRepository.enqueue({
            shopDomain,
            type: "coupon",
            toEmail: customerEmail,
            toName: customerName,
            reviewId,
            productIds: [],
            productsJson: JSON.stringify([{ coupon_code: couponCode, coupon_discount: couponDiscount }]),
            scheduledAt: new Date(),
        });
    },

    async processDueEmails(shopDomain) {
        try {
            const [shop, notifSettings] = await Promise.all([
                db.shop.findUnique({ where: { shopDomain } }),
                shopNotificationSettingsRepository.getByShop(shopDomain),
            ]);
            if (!shop || !shop.smtpHost) return;

            const transport = buildSmtpTransport(shop);
            if (!transport) return;

            // Expire stale tokens before processing
            await reviewRequestRepository.markExpiredBatch(shopDomain);

            const rows = await emailQueueRepository.claimDue(shopDomain);
            if (rows.length === 0) return { processed: 0 };

            const results = await Promise.allSettled(rows.map((row) => sendRow(transport, shop, row, notifSettings)));
            return {
                processed: rows.length,
                sent: results.filter((result) => result.status === "fulfilled").length,
            };
        } catch (err) {
            console.error(`[emailService] processDueEmails error for ${shopDomain}:`, err.message);
            throw err;
        }
    },

    async processDueEmailsForDueShops() {
        const shopDomains = await emailQueueRepository.listShopsWithDueRows();
        if (shopDomains.length === 0) return { shops: 0, processed: 0 };

        const results = await Promise.allSettled(
            shopDomains.map((shopDomain) => emailService.processDueEmails(shopDomain))
        );
        return {
            shops: shopDomains.length,
            processed: results.reduce((total, result) => {
                if (result.status !== "fulfilled") return total;
                return total + (result.value?.processed || 0);
            }, 0),
        };
    },

    /** Verify SMTP connection without sending a message. Returns { ok, error }. */
    async verifySmtp(shopData) {
        const transport = buildSmtpTransport(shopData);
        if (!transport) return { ok: false, error: "SMTP not configured — fill in all required fields." };
        try {
            await transport.verify();
            return { ok: true };
        } catch (err) {
            return { ok: false, error: err.message };
        }
    },

    /** Send a test email using the saved (decrypted) config. */
    async sendTestEmail(shop, toEmail) {
        const transport = buildSmtpTransport(shop);
        if (!transport) throw new Error("SMTP is not configured. Please fill in all SMTP fields.");

        await transport.sendMail({
            from: `"${shop.smtpFromName || "Spark Reviews"}" <${shop.smtpFromEmail || shop.smtpUser}>`,
            to: toEmail,
            subject: "Spark Reviews — SMTP Test Email",
            html: `<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px 24px;">
  <h2 style="color: #202223;">&#10003; SMTP is working!</h2>
  <p>Your email settings are configured correctly. Review request emails will be sent from <strong>${shop.smtpFromEmail || shop.smtpUser}</strong>.</p>
  <p style="color: #6d7175; font-size: 13px;">This is a test email from Spark Reviews.</p>
</div>`,
        });
    },

    async sendTemplateSampleEmail(shop, toEmail, template) {
        const transport = buildSmtpTransport(shop);
        if (!transport) throw new Error("SMTP is not configured.");

        const { subject, bodyHtml } = emailTemplateService.renderTemplate(template, {
            ...EMAIL_TEMPLATE_SAMPLE_VARIABLES,
            shop_name: shop.shopName || EMAIL_TEMPLATE_SAMPLE_VARIABLES.shop_name,
            primary_color: template.primaryColor || template.accentColor || shop.emailPrimaryColor || "#000000",
            accent_color: template.accentColor || template.primaryColor || shop.emailPrimaryColor || "#000000",
            star_color: template.starColor || "#f59e0b",
            cta_text: template.ctaText || shop.emailCtaText || "Write a Review",
            logo_url: template.logoUrl || shop.emailLogoUrl || "",
        });

        await transport.sendMail({
            from: `"${shop.smtpFromName || shop.shopName || "Reviews"}" <${shop.smtpFromEmail || shop.smtpUser}>`,
            to: toEmail,
            subject: `[Sample] ${subject}`,
            html: bodyHtml,
        });
    },

    /** Manually retry a single failed queue row. */
    async retryQueueRow(shopDomain, queueId) {
        const row = await emailQueueRepository.getById(queueId);
        if (!row || row.shopDomain !== shopDomain) throw new Error("Queue row not found.");
        if (row.status !== "failed") throw new Error("Only failed rows can be retried.");
        await emailQueueRepository.retryFailed(queueId);
        return { ok: true };
    },

    /** Manually trigger queue processing for a shop (e.g. from settings UI). */
    async processNow(shopDomain) {
        await emailQueueRepository.makePendingReviewRequestsDue(shopDomain);
        return emailService.processDueEmails(shopDomain);
    },

    async retryFailedEmails(shopDomain) {
        return emailQueueRepository.retryFailedForShop(shopDomain);
    },

    /** Re-queue an existing ReviewRequest with a fresh token (manual resend from history). */
    async resendRequest(shopDomain, requestId) {
        const record = await db.reviewRequest.findFirst({
            where: { id: requestId, shopDomain },
        });
        if (!record) throw new Error("Review request not found.");
        if (record.status === "reviewed" || record.reviewId) {
            throw new Error("Reviewed requests cannot be resent.");
        }

        const shop = await db.shop.findUnique({ where: { shopDomain } });
        if (!shop) throw new Error("Shop not found.");

        // Generate a fresh token
        const rawToken = generateToken();
        const tokenHash = hashToken(rawToken);
        const reviewLink = buildClickTrackLink(shopDomain, rawToken);
        const expiresAt = tokenExpiryDate();

        const renewedRequest = await reviewRequestRepository.renewForResend(requestId, {
            tokenHash,
            expiresAt,
        });

        const productsForEmail = [
            {
                id: record.productId,
                title: record.productTitle,
                handle: record.productHandle,
                reviewLink,
            },
        ];

        await emailQueueRepository.enqueue({
            shopDomain,
            type: "review_request",
            toEmail: record.customerEmail,
            toName: record.customerName,
            orderId: record.orderId,
            orderName: record.orderName,
            trigger: record.trigger,
            productIds: [record.productId],
            productsJson: JSON.stringify(productsForEmail),
            scheduledAt: new Date(),
            requestIds: [renewedRequest.id],
        });

        return { ok: true };
    },

    /** Fetch request history for the settings UI. */
    async getRequestHistory(shopDomain, filters) {
        return reviewRequestRepository.listByShop(shopDomain, filters);
    },
};

