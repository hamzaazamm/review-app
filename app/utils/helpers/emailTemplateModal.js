import {
    EMAIL_TEMPLATE_HEADLINE_DEFAULTS,
    EMAIL_TEMPLATE_MESSAGE_DEFAULTS,
    EMAIL_TEMPLATE_MODAL_DEFAULTS,
    EMAIL_TEMPLATE_MODAL_TABS,
} from "@/utils/constants/emailTemplateModal";

function buildStarsMarkup(settings) {
    const starCount = Math.min(7, Math.max(3, Number(settings.starCount) || 5));
    const starsMarkup = "&#9733;".repeat(starCount);
    const stars = settings.reviewTrigger === "nps"
        ? `<p style="font-size: 18px; font-weight: 700; letter-spacing: 4px; margin: 0;">0 1 2 3 4 5 6 7 8 9 10</p>`
        : `<p style="font-size: 30px; letter-spacing: 5px; color: {{star_color}}; margin: 0;">${starsMarkup}</p>`;
    const bothLabel = settings.reviewTrigger === "both"
        ? `<p style="font-size: 12px; color: #6d7175; margin: 8px 0 0;">Stars and Net Promoter Score are enabled.</p>`
        : "";
    const helper = settings.showStarsHelpText
        ? `<p style="font-size: 12px; color: #6d7175; margin: 8px 0 0;">Click a score to start your review.</p>`
        : "";

    return `${stars}${bothLabel}${helper}`;
}

function getReviewTypeCopy(reviewType) {
    if (reviewType === "shop") return "your shopping experience";
    if (reviewType === "both") return "your product and store experience";
    return "your product";
}

function escapeHtml(value = "") {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

// Rich text for inline/single-line contexts — strips outer <p> wrapper Tiptap adds
function getInlineRichTextSetting(value, fallback) {
    const trimmed = String(value || "").trim();
    const stripped = trimmed.replace(/^<p>([\s\S]*)<\/p>$/, "$1").trim();
    return stripped || escapeHtml(fallback);
}

// Logo img — sits at the top-left of whatever container it's placed in.
// display: {{logo_display}} hides it (and its margin) when no logo is set.
function getLogoInline(marginBottom = "16px") {
    return `<img src="{{logo_url}}" alt="" width="auto" style="display: {{logo_display}}; max-height: 44px; max-width: 150px; object-fit: contain; margin-bottom: ${marginBottom};" />`;
}

// Preheader — hidden text shown in email client preview pane before opening
function getPreheaderSection(settings) {
    const text = String(settings.preheaderText || "").trim();
    if (!text) return "";
    return `<div style="display: none; max-height: 0; overflow: hidden; mso-hide: all;">${escapeHtml(text)}&zwnj;&nbsp;&zwj;&zwnj;&nbsp;&zwj;&zwnj;&nbsp;</div>`;
}

// CTA button display style based on width setting
function getCtaDisplay(settings) {
    return settings.ctaButtonWidth === "full"
        ? "display: block; width: 100%; box-sizing: border-box; text-align: center;"
        : "display: inline-block;";
}

function getMessageMarkup(settings, fallback, style) {
    const raw = String(settings.messageText || "").trim();
    if (raw && /<[^>]+>/.test(raw)) {
        return `<div style="${style}">${raw}</div>`;
    }
    return `<p style="${style}">${escapeHtml(raw || fallback)}</p>`;
}

function getOrderCopy(settings, prefix = " from order ") {
    return settings.showOrderNumber ? `${prefix}{{order_name}}` : "";
}

function getButtonRadius(settings, fallback) {
    const radius = Number(settings.buttonRadius);
    return Number.isFinite(radius) ? Math.max(0, radius) : fallback;
}

function getProductRowMarkup(settings, borderColor = "#e1e3e5", background = "#ffffff") {
    const imageCell = settings.showProductImage
        ? `<td style="width: 88px; padding: 14px;">
      <img src="{{product_image_url}}" alt="{{product_name}}" width="72" height="72" style="width: 72px; height: 72px; border-radius: 8px; object-fit: cover; background: #f1f2f4;" />
    </td>`
        : "";
    const detailPadding = settings.showProductImage ? "14px 14px 14px 0" : "14px";
    const variant = settings.showProductVariant
        ? `<p style="margin: 0; font-size: 13px; color: #6d7175;">{{product_variant}}</p>`
        : "";

    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid ${borderColor}; border-radius: 10px; background: ${background}; margin: 0 0 26px;">
  <tr>
    ${imageCell}
    <td style="padding: ${detailPadding};">
      <p style="margin: 0 0 4px; font-size: 15px; font-weight: 700;">{{product_name}}</p>
      ${variant}
    </td>
  </tr>
</table>`;
}

function getSpotlightProductMarkup(settings) {
    const image = settings.showProductImage
        ? `<td style="width: 116px;"><img src="{{product_image_url}}" alt="{{product_name}}" width="104" height="104" style="width: 104px; height: 104px; border-radius: 14px; object-fit: cover; background: #f1f2f4;" /></td>`
        : "";
    const variant = settings.showProductVariant
        ? `<p style="margin: 0 0 9px; color: #78716c;">{{product_variant}}</p>`
        : "";
    const order = settings.showOrderNumber
        ? `<p style="margin: 0; font-size: 13px; color: #9a3412;">Order {{order_name}}</p>`
        : "";

    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin: 0 0 24px;"><tr>${image}<td><p style="margin: 0 0 5px; font-size: 17px; font-weight: 800;">{{product_name}}</p>${variant}${order}</td></tr></table>`;
}

function getRatingPanel(settings, panelStyle) {
    return `<div style="${panelStyle}">
  ${buildStarsMarkup(settings)}
</div>`;
}

function buildAdvancedSampleOne(settings, reviewCopy) {
    const headline = getInlineRichTextSetting(settings.headlineText, "Help shoppers choose with confidence");
    const message = `Share a detailed review about ${reviewCopy}${getOrderCopy(settings)}.`;

    return `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; color: #202223;">
  ${getPreheaderSection(settings)}
  <div style="padding: 34px 30px; background: {{accent_color}}; color: #ffffff;">
    ${getLogoInline("14px")}
    <p style="margin: 0 0 10px; font-size: 13px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase;">Verified buyer request</p>
    <h1 style="margin: 0 0 10px; font-size: 32px; line-height: 1.18;">${headline}</h1>
    <p style="margin: 0; color: #ccfbf1; line-height: 1.6;">Your experience with {{shop_name}} can answer their next question.</p>
  </div>
  <div style="padding: 30px;">
    <p style="margin: 0 0 16px;">Hi {{customer_name}},</p>
    ${getMessageMarkup(settings, message, "margin: 0 0 22px; line-height: 1.65;")}
    ${getProductRowMarkup(settings, "#99f6e4", "#f0fdfa")}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin: 0 0 22px;"><tr><td style="width: 50%; padding-right: 6px;"><div style="border-radius: 10px; background: #f8fafc; padding: 14px; font-size: 13px;"><strong style="display: block; margin-bottom: 4px;">Useful reviews</strong> mention fit, quality, and delivery.</div></td><td style="width: 50%; padding-left: 6px;"><div style="border-radius: 10px; background: #f8fafc; padding: 14px; font-size: 13px;"><strong style="display: block; margin-bottom: 4px;">Verified</strong> your email link confirms the purchase.</div></td></tr></table>
    ${getRatingPanel(settings, "border-radius: 12px; background: #ecfeff; padding: 22px; text-align: center; margin-bottom: 22px;")}
    <p style="text-align: center; margin: 0;"><a href="{{review_link}}" style="${getCtaDisplay(settings)} padding: 15px 34px; border-radius: ${getButtonRadius(settings, 10)}px; background: {{primary_color}}; color: #ffffff; font-weight: 800; text-decoration: none;">{{cta_text}}</a></p>
  </div>
</div>`;
}

function buildAdvancedSampleTwo(settings, reviewCopy) {
    const headline = getInlineRichTextSetting(settings.headlineText, "Show how it looks in real life");
    const message = `Your review about ${reviewCopy} can include the details other customers cannot see from a product page.`;

    return `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; background: #fff7ed; color: #292524;">
  ${getPreheaderSection(settings)}
  <div style="border-radius: 18px; background: #ffffff; overflow: hidden; border: 1px solid #fed7aa;">
    <div style="padding: 26px 28px; background: #ffedd5;">
      ${getLogoInline("12px")}
      <p style="margin: 0 0 10px; font-size: 14px; font-weight: 800;">{{shop_name}} photo review</p>
      <h1 style="margin: 0; font-size: 30px; line-height: 1.2;">${headline}</h1>
    </div>
    <div style="padding: 28px;">
      <p style="margin: 0 0 16px;">Hi {{customer_name}},</p>
      ${getMessageMarkup(settings, message, "margin: 0 0 22px; line-height: 1.7;")}
      ${getSpotlightProductMarkup(settings)}
      ${getRatingPanel(settings, "padding: 18px; border: 1px dashed #fb923c; border-radius: 12px; text-align: center; margin-bottom: 20px;")}
      <p style="margin: 0;"><a href="{{review_link}}" style="${getCtaDisplay(settings)} border-radius: ${getButtonRadius(settings, 12)}px; padding: 15px 18px; background: {{primary_color}}; color: #ffffff; text-align: center; font-weight: 800; text-decoration: none;">{{cta_text}}</a></p>
    </div>
  </div>
</div>`;
}

function buildAdvancedSampleThree(settings, reviewCopy) {
    const headline = getInlineRichTextSetting(settings.headlineText, "Review what arrived");
    const message = `Hi {{customer_name}}, tell us about ${reviewCopy}${getOrderCopy(settings)}.`;

    return `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 36px 28px; background: #f8fafc; color: #0f172a;">
  ${getPreheaderSection(settings)}
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;"><tr><td style="vertical-align: middle;">${getLogoInline("0")}</td><td align="right"><span style="display: inline-block; border-radius: 999px; background: #dbeafe; padding: 6px 12px; color: #1d4ed8; font-size: 12px; font-weight: 700;">Multi-product ready</span></td></tr></table>
  <h1 style="margin: 0 0 12px; font-size: 30px;">${headline}</h1>
  ${getMessageMarkup(settings, message, "margin: 0 0 20px; color: #475569; line-height: 1.65;")}
  ${getProductRowMarkup(settings, "#bfdbfe", "#ffffff")}
  <div style="border-radius: 12px; background: #ffffff; border: 1px solid #e2e8f0; padding: 18px; margin-bottom: 20px;">
    <p style="margin: 0 0 12px; font-size: 13px; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: .08em;">Start with a rating</p>
    ${getRatingPanel(settings, "text-align: center;")}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td><a href="{{review_link}}" style="${getCtaDisplay(settings)} border-radius: ${getButtonRadius(settings, 9)}px; padding: 14px 26px; background: {{primary_color}}; color: #ffffff; font-weight: 800; text-decoration: none;">{{cta_text}}</a></td><td align="right" style="font-size: 12px; color: #64748b;">Takes about 1 minute</td></tr></table>
</div>`;
}

function buildAdvancedSampleFour(settings, reviewCopy) {
    const headline = getInlineRichTextSetting(settings.headlineText, "One honest review goes a long way");
    const message = `Hi {{customer_name}}, thank you${getOrderCopy(settings, " for order ")}. Share how ${reviewCopy} worked for you.`;

    return `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 42px 34px; background: #ffffff; color: #111827;">
  ${getPreheaderSection(settings)}
  <div style="height: 4px; border-radius: 999px; background: {{accent_color}}; margin-bottom: 24px;"></div>
  ${getLogoInline("20px")}
  <h1 style="margin: 0 0 16px; max-width: 420px; font-size: 34px; line-height: 1.16; letter-spacing: 0;">${headline}</h1>
  ${getMessageMarkup(settings, message, "margin: 0 0 18px; line-height: 1.72; color: #4b5563;")}
  ${getProductRowMarkup(settings, "#e5e7eb", "#f9fafb")}
  ${getRatingPanel(settings, "padding: 24px 0; border-top: 1px solid #e5e7eb; border-bottom: 1px solid #e5e7eb; text-align: left; margin-bottom: 24px;")}
  <p style="margin: 0 0 12px;"><a href="{{review_link}}" style="${getCtaDisplay(settings)} padding: 14px 30px; border-radius: ${getButtonRadius(settings, 8)}px; background: {{primary_color}}; color: #ffffff; font-weight: 800; text-decoration: none;">{{cta_text}}</a></p>
  <p style="margin: 0; font-size: 12px; color: #6b7280;">Your review is linked to your purchase email for trust and authenticity.</p>
</div>`;
}

export function buildModalTemplateHtml(settings = {}) {
    const reviewCopy = getReviewTypeCopy(settings.reviewType);
    if (settings.type === "reminder") return buildAdvancedSampleTwo(settings, reviewCopy);
    if (settings.type === "reminder_2") return buildAdvancedSampleThree(settings, reviewCopy);
    if (settings.type === "reminder_3") return buildAdvancedSampleFour(settings, reviewCopy);
    return buildAdvancedSampleOne(settings, reviewCopy);
}

export function buildModalTemplateSubject(settings = {}) {
    if (settings.type === "review_request") return "Your verified review can help {{shop_name}} shoppers";
    if (settings.type === "reminder") return "Share a photo review for your {{shop_name}} order";
    if (settings.type === "reminder_2") return "{{customer_name}}, review what arrived from {{shop_name}}";
    if (settings.type === "reminder_3") return "One honest review for {{shop_name}}";
    if (settings.reviewType === "shop") return "Let us know about your {{shop_name}} experience";
    if (settings.reviewType === "both") return "Review your order from {{shop_name}}";
    return "Let us know what you think about your {{shop_name}} order";
}

export function toModalTemplateState(template = {}, tabType) {
    const tab = EMAIL_TEMPLATE_MODAL_TABS.find((item) => item.type === tabType);
    const settings = {
        ...EMAIL_TEMPLATE_MODAL_DEFAULTS,
        ...template,
        type: tabType,
        templateName: template.templateName || tab?.defaultName || "Review request",
    };

    return {
        ...settings,
        // Pre-fill headline/message with per-tab defaults when not customised,
        // so the editor shows the same text the merchant sees in the preview.
        headlineText: settings.headlineText || EMAIL_TEMPLATE_HEADLINE_DEFAULTS[tabType] || "",
        messageText: settings.messageText || EMAIL_TEMPLATE_MESSAGE_DEFAULTS[tabType] || "",
        preheaderText: settings.preheaderText || "",
        subject: template.subject || buildModalTemplateSubject(settings),
        bodyHtml: template.bodyHtml || buildModalTemplateHtml(settings),
    };
}

export function buildModalTemplatePayload(settings = {}) {
    return {
        ...settings,
        // Use stored subject if merchant has customised it; otherwise auto-generate
        subject: settings.subject?.trim() || buildModalTemplateSubject(settings),
        bodyHtml: buildModalTemplateHtml(settings),
    };
}

export function getModalTemplateSignature(settings = {}) {
    return JSON.stringify({
        isActive: settings.isActive ?? true,
        templateName: settings.templateName || "",
        subject: settings.subject || "",
        preheaderText: settings.preheaderText || "",
        reviewType: settings.reviewType || "product",
        reviewTrigger: settings.reviewTrigger || "stars",
        showStarsHelpText: settings.showStarsHelpText ?? true,
        accentColor: settings.accentColor || "#000000",
        starColor: settings.starColor || "#f59e0b",
        ctaText: settings.ctaText || "Write a Review",
        starCount: Number(settings.starCount) || 5,
        headlineText: settings.headlineText || "",
        messageText: settings.messageText || "",
        showProductImage: settings.showProductImage ?? true,
        showProductVariant: settings.showProductVariant ?? true,
        showOrderNumber: settings.showOrderNumber ?? true,
        buttonRadius: Number(settings.buttonRadius ?? 10),
        ctaButtonWidth: settings.ctaButtonWidth || "auto",
    });
}
