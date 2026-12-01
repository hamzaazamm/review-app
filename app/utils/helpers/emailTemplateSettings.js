import { EMAIL_TEMPLATE_MODAL_DEFAULTS } from "@/utils/constants/emailTemplateModal";

const EMAIL_TEMPLATE_SETTING_KEYS = [
    "templateName",
    "reviewType",
    "reviewTrigger",
    "showStarsHelpText",
    "isFavorite",
    "isSelected",
    "accentColor",
    "starColor",
    "ctaText",
    "starCount",
    "headlineText",
    "messageText",
    "showProductImage",
    "showProductVariant",
    "showOrderNumber",
    "buttonRadius",
];

function getSettingsSource(template = {}) {
    return template.settings && typeof template.settings === "object" && !Array.isArray(template.settings)
        ? template.settings
        : template;
}

export function buildEmailTemplateSettings(template = {}) {
    const source = getSettingsSource(template);

    return {
        templateName: source.templateName || null,
        reviewType: source.reviewType || EMAIL_TEMPLATE_MODAL_DEFAULTS.reviewType,
        reviewTrigger: source.reviewTrigger || EMAIL_TEMPLATE_MODAL_DEFAULTS.reviewTrigger,
        showStarsHelpText: source.showStarsHelpText ?? EMAIL_TEMPLATE_MODAL_DEFAULTS.showStarsHelpText,
        isFavorite: source.isFavorite ?? EMAIL_TEMPLATE_MODAL_DEFAULTS.isFavorite,
        isSelected: source.isSelected ?? false,
        accentColor: source.accentColor || EMAIL_TEMPLATE_MODAL_DEFAULTS.accentColor,
        starColor: source.starColor || EMAIL_TEMPLATE_MODAL_DEFAULTS.starColor,
        ctaText: source.ctaText || EMAIL_TEMPLATE_MODAL_DEFAULTS.ctaText,
        starCount: Number(source.starCount) || EMAIL_TEMPLATE_MODAL_DEFAULTS.starCount,
        headlineText: source.headlineText || EMAIL_TEMPLATE_MODAL_DEFAULTS.headlineText,
        messageText: source.messageText || EMAIL_TEMPLATE_MODAL_DEFAULTS.messageText,
        showProductImage: source.showProductImage ?? EMAIL_TEMPLATE_MODAL_DEFAULTS.showProductImage,
        showProductVariant: source.showProductVariant ?? EMAIL_TEMPLATE_MODAL_DEFAULTS.showProductVariant,
        showOrderNumber: source.showOrderNumber ?? EMAIL_TEMPLATE_MODAL_DEFAULTS.showOrderNumber,
        buttonRadius: Number(source.buttonRadius ?? EMAIL_TEMPLATE_MODAL_DEFAULTS.buttonRadius),
    };
}

export function normalizeEmailTemplate(template) {
    if (!template) return template;

    return {
        ...template,
        ...buildEmailTemplateSettings(template),
    };
}

export function pickEmailTemplateSettings(template = {}) {
    const settings = buildEmailTemplateSettings(template);

    return EMAIL_TEMPLATE_SETTING_KEYS.reduce((picked, key) => ({
        ...picked,
        [key]: settings[key],
    }), {});
}
