import { EMAIL_TEMPLATE_SAMPLE_VARIABLES } from "@/utils/constants/emailTemplateModal";
import { renderEmailTemplate, renderTemplateValue } from "@/utils/helpers/emailTemplateRenderer";

export const EMAIL_PREVIEW_SAMPLE = EMAIL_TEMPLATE_SAMPLE_VARIABLES;

function buildPreviewVariables(branding = {}) {
    return {
        ...EMAIL_PREVIEW_SAMPLE,
        logo_url: branding.logoUrl || "",
        logo_display: branding.logoUrl ? "block" : "none",
        preheader_text: branding.preheaderText || "",
        primary_color: branding.primaryColor || "#000000",
        accent_color: branding.accentColor || branding.primaryColor || "#000000",
        star_color: branding.starColor || "#f59e0b",
        cta_text: branding.ctaText || "Write a Review",
    };
}

export function renderEmailPreviewValue(value = "", branding = {}) {
    return renderTemplateValue(value, buildPreviewVariables(branding));
}

export function buildEmailPreview(templateState = {}, branding = {}) {
    const rendered = renderEmailTemplate(templateState, buildPreviewVariables(branding));
    return { subject: rendered.subject, html: rendered.bodyHtml };
}
