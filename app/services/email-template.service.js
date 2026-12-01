import db from "@/db.server";
import {
    DEFAULT_EMAIL_TEMPLATES,
    REVIEW_REQUEST_SAMPLE_TYPES,
} from "@/utils/constants/emailTemplates";
import { renderEmailTemplate } from "@/utils/helpers/emailTemplateRenderer";
import {
    normalizeEmailTemplate,
    pickEmailTemplateSettings,
} from "@/utils/helpers/emailTemplateSettings";

export const emailTemplateService = {
    async getOrCreateDefaults(shopDomain) {
        const types = Object.keys(DEFAULT_EMAIL_TEMPLATES);
        const existing = await db.emailTemplate.findMany({
            where: { shopDomain, type: { in: types } },
            select: { type: true },
        });
        const existingTypes = new Set(existing.map((template) => template.type));
        const missing = types.filter((type) => !existingTypes.has(type));

        if (missing.length > 0) {
            await db.emailTemplate.createMany({
                data: missing.map((type) => ({
                    shopDomain,
                    type,
                    subject: DEFAULT_EMAIL_TEMPLATES[type].subject,
                    bodyHtml: DEFAULT_EMAIL_TEMPLATES[type].bodyHtml,
                    settings: pickEmailTemplateSettings(DEFAULT_EMAIL_TEMPLATES[type]),
                    delayDays: DEFAULT_EMAIL_TEMPLATES[type].delayDays,
                    isActive: true,
                })),
                skipDuplicates: true,
            });
        }

        const templates = await db.emailTemplate.findMany({
            where: { shopDomain },
            orderBy: { type: "asc" },
        });

        return templates.map(normalizeEmailTemplate);
    },

    async getTemplate(shopDomain, type) {
        const template = await db.emailTemplate.findUnique({
            where: { shopDomain_type: { shopDomain, type } },
        });

        if (template || !DEFAULT_EMAIL_TEMPLATES[type]) return normalizeEmailTemplate(template);

        await emailTemplateService.getOrCreateDefaults(shopDomain);
        const defaultTemplate = await db.emailTemplate.findUnique({
            where: { shopDomain_type: { shopDomain, type } },
        });

        return normalizeEmailTemplate(defaultTemplate);
    },

    async getSelectedReviewRequestTemplate(shopDomain) {
        await emailTemplateService.getOrCreateDefaults(shopDomain);
        const samples = await db.emailTemplate.findMany({
            where: {
                shopDomain,
                type: { in: REVIEW_REQUEST_SAMPLE_TYPES },
            },
            orderBy: { updatedAt: "desc" },
        });
        const templates = samples.map(normalizeEmailTemplate);
        const activeTemplates = templates.filter((template) => template.isActive !== false);

        return activeTemplates.find((template) => template.isSelected)
            || activeTemplates.find((template) => template.type === "review_request")
            || templates.find((template) => template.type === "review_request")
            || null;
    },

    async saveTemplate(shopDomain, type, {
        subject,
        bodyHtml,
        isActive,
        delayDays,
        templateName,
        reviewType,
        reviewTrigger,
        showStarsHelpText,
        isFavorite,
        accentColor,
        starColor,
        ctaText,
        starCount,
        headlineText,
        messageText,
        showProductImage,
        showProductVariant,
        showOrderNumber,
        buttonRadius,
    }) {
        const isRequestSample = REVIEW_REQUEST_SAMPLE_TYPES.includes(type);
        const settings = pickEmailTemplateSettings({
            templateName,
            reviewType,
            reviewTrigger,
            showStarsHelpText,
            isFavorite,
            isSelected: isRequestSample,
            accentColor,
            starColor,
            ctaText,
            starCount,
            headlineText,
            messageText,
            showProductImage,
            showProductVariant,
            showOrderNumber,
            buttonRadius,
        });

        const template = await db.$transaction(async (transaction) => {
            if (isRequestSample) {
                const otherSamples = await transaction.emailTemplate.findMany({
                    where: {
                        shopDomain,
                        type: { in: REVIEW_REQUEST_SAMPLE_TYPES.filter((sampleType) => sampleType !== type) },
                    },
                    select: { id: true, settings: true },
                });

                await Promise.all(otherSamples.map((sample) =>
                    transaction.emailTemplate.update({
                        where: { id: sample.id },
                        data: { settings: { ...sample.settings, isSelected: false } },
                    })
                ));
            }

            return transaction.emailTemplate.upsert({
                where: { shopDomain_type: { shopDomain, type } },
                update: {
                    subject,
                    bodyHtml,
                    isActive: isActive ?? true,
                    delayDays: delayDays ?? 7,
                    settings,
                },
                create: {
                    shopDomain,
                    type,
                    subject,
                    bodyHtml,
                    isActive: isActive ?? true,
                    delayDays: delayDays ?? 7,
                    settings,
                },
            });
        });

        return normalizeEmailTemplate(template);
    },

    renderTemplate(template, vars) {
        return renderEmailTemplate(template, vars);
    },
};
