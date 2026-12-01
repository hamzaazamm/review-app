import sanitizeHtml from "sanitize-html";
import { STAGED_UPLOADS_CREATE } from "@/graphql/mutations/stagedUpload.server";
import { EMAIL_TEMPLATE_MODAL_DEFAULTS } from "@/utils/constants/emailTemplateModal";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { emailTemplateService } from "@/services/email-template.service";
import {
  DISABLED_SELECTED_TEMPLATE_ERROR,
  REVIEW_REQUEST_SAMPLE_TYPES,
} from "@/utils/constants/emailTemplates";
import { emailService } from "@/services/email.service";
import { EMAIL_SETTINGS_INTENTS } from "@/utils/constants/emails";
import { getEmailWorkflowSetupPatch } from "@/utils/constants/emailWorkflowDefaults";
import { encryptSmtpPassword } from "@/utils/server/crypto";

const RICH_TEXT_ALLOWED = {
  allowedTags: ["p", "strong", "em", "a", "br", "ul", "ol", "li"],
  allowedAttributes: { a: ["href", "target", "rel"] },
  allowedSchemes: ["http", "https", "mailto"],
};

function sanitizeRichText(value) {
  return sanitizeHtml(String(value || ""), RICH_TEXT_ALLOWED).trim();
}

function json(payload, init) {
  return Response.json(payload, init);
}

function parsePort(value) {
  const n = parseInt(value, 10);
  return Number.isFinite(n) ? n : null;
}

function parseIntOr(value, fallback) {
  const n = parseInt(value, 10);
  return Number.isFinite(n) ? n : fallback;
}

function buildSmtpPatch(formData, existingShop, rawPass) {
  const patch = {
    ...getEmailWorkflowSetupPatch(existingShop),
    smtpHost: formData.get("smtpHost")?.trim() || null,
    smtpPort: parsePort(formData.get("smtpPort")),
    smtpEncryption: formData.get("smtpEncryption") || "STARTTLS",
    smtpUser: formData.get("smtpUser")?.trim() || null,
    smtpFromEmail: formData.get("smtpFromEmail")?.trim() || null,
    smtpFromName: formData.get("smtpFromName")?.trim() || null,
  };
  if (rawPass) patch.smtpPass = encryptSmtpPassword(rawPass);
  return patch;
}

async function applyVerification(shopDomain) {
  const shop = await shopSettingsRepository.getByShop(shopDomain);
  const { ok, error } = await emailService.verifySmtp(shop);
  await shopSettingsRepository.update(shopDomain, {
    smtpVerifiedAt: ok ? new Date() : null,
    smtpLastError: ok ? null : (error || "Verification failed"),
  });
  return { ok, error };
}

async function handleSaveSmtp({ shopDomain, formData, intent }) {
  const rawPass = formData.get("smtpPass")?.trim();
  const existing = await shopSettingsRepository.getByShop(shopDomain);
  await shopSettingsRepository.update(shopDomain, buildSmtpPatch(formData, existing, rawPass));
  const { ok, error } = await applyVerification(shopDomain);
  return json({ success: true, intent, verified: ok, verifyError: error || null });
}

async function handleSaveEmailSettings({ shopDomain, formData, intent }) {
  const rawPass = formData.get("smtpPass")?.trim();
  const existing = await shopSettingsRepository.getByShop(shopDomain);
  const patch = {
    ...buildSmtpPatch(formData, existing, rawPass),
    emailRequestScope: formData.get("emailRequestScope") || "order",
    emailMaxProductsPerOrder: parseIntOr(formData.get("emailMaxProductsPerOrder"), 5),
    emailSkipReviewedProducts: formData.get("emailSkipReviewedProducts") === "true",
  };
  await shopSettingsRepository.update(shopDomain, patch);
  const { ok, error } = await applyVerification(shopDomain);
  return json({ success: true, intent, verified: ok, verifyError: error || null });
}

async function handleVerifySmtp({ shopDomain, intent }) {
  const { ok, error } = await applyVerification(shopDomain);
  return json({ success: ok, intent, verified: ok, verifyError: error || null });
}

async function handleTestEmail({ shopDomain, formData, intent }) {
  const toEmail = formData.get("toEmail")?.trim();
  if (!toEmail) return json({ error: "Email address is required." }, { status: 400 });
  try {
    const shop = await shopSettingsRepository.getByShop(shopDomain);
    await emailService.sendTestEmail(shop, toEmail);
    return json({ success: true, intent });
  } catch (err) {
    return json({ error: err.message }, { status: 400 });
  }
}

async function handleSaveScope({ shopDomain, formData, intent }) {
  await shopSettingsRepository.update(shopDomain, {
    emailRequestScope: formData.get("emailRequestScope") || "order",
    emailMaxProductsPerOrder: parseIntOr(formData.get("emailMaxProductsPerOrder"), 5),
    emailSkipReviewedProducts: formData.get("emailSkipReviewedProducts") === "true",
  });
  return json({ success: true, intent });
}

async function handleSaveTemplate({ shopDomain, formData, intent }) {
  const type = formData.get("type");
  const delayDays = parseIntOr(formData.get("delayDays"), 7);
  const isActive = formData.get("isActive") === "true";

  if (REVIEW_REQUEST_SAMPLE_TYPES.includes(type) && !isActive) {
    return json({ error: DISABLED_SELECTED_TEMPLATE_ERROR, intent, type }, { status: 400 });
  }

  try {
    await Promise.all([
      emailTemplateService.saveTemplate(shopDomain, type, {
        subject: formData.get("subject"),
        bodyHtml: formData.get("bodyHtml"),
        isActive,
        delayDays,
        templateName: formData.get("templateName")?.trim() || null,
        reviewType: formData.get("reviewType") || "product",
        reviewTrigger: formData.get("reviewTrigger") || "stars",
        showStarsHelpText: formData.get("showStarsHelpText") === "true",
        isFavorite: formData.get("isFavorite") === "true",
        accentColor: formData.get("accentColor") || EMAIL_TEMPLATE_MODAL_DEFAULTS.accentColor,
        starColor: formData.get("starColor") || EMAIL_TEMPLATE_MODAL_DEFAULTS.starColor,
        ctaText: formData.get("ctaText") || EMAIL_TEMPLATE_MODAL_DEFAULTS.ctaText,
        starCount: parseIntOr(formData.get("starCount"), 5),
        headlineText: sanitizeRichText(formData.get("headlineText")),
        messageText: sanitizeRichText(formData.get("messageText")),
        preheaderText: formData.get("preheaderText")?.trim() || "",
        showProductImage: formData.get("showProductImage") === "true",
        showProductVariant: formData.get("showProductVariant") === "true",
        showOrderNumber: formData.get("showOrderNumber") === "true",
        buttonRadius: parseIntOr(formData.get("buttonRadius"), 0),
        ctaButtonWidth: formData.get("ctaButtonWidth") || "auto",
      }),
      shopSettingsRepository.update(shopDomain, {
        emailLogoUrl: formData.get("emailLogoUrl")?.trim() || null,
        emailPrimaryColor: formData.get("emailPrimaryColor")?.trim() || EMAIL_TEMPLATE_MODAL_DEFAULTS.accentColor,
        emailCtaText: formData.get("emailCtaText")?.trim() || EMAIL_TEMPLATE_MODAL_DEFAULTS.ctaText,
      }),
    ]);
    return json({ success: true, intent, type });
  } catch (error) {
    console.error("[email-settings] template save failed:", error);
    return json({
      error: "Template could not be saved. Check the email template database migration and try again.",
      intent,
      type,
    }, { status: 500 });
  }
}

async function handleSendTemplateSample({ shopDomain, adminEmail, formData, intent }) {
  const toEmail = adminEmail;
  if (!toEmail) {
    return json({
      error: "Admin email is unavailable. Add a sender email in SMTP settings first.",
    }, { status: 400 });
  }
  try {
    const shop = await shopSettingsRepository.getByShop(shopDomain);
    await emailService.sendTemplateSampleEmail(shop, toEmail, {
      subject: formData.get("subject") || "",
      bodyHtml: formData.get("bodyHtml") || "",
      accentColor: formData.get("accentColor") || EMAIL_TEMPLATE_MODAL_DEFAULTS.accentColor,
      starColor: formData.get("starColor") || EMAIL_TEMPLATE_MODAL_DEFAULTS.starColor,
      ctaText: formData.get("ctaText") || EMAIL_TEMPLATE_MODAL_DEFAULTS.ctaText,
      logoUrl: formData.get("emailLogoUrl") || "",
      primaryColor: formData.get("emailPrimaryColor") || "",
    });
    return json({ success: true, intent, toEmail });
  } catch (err) {
    return json({ error: err.message, intent }, { status: 400 });
  }
}

export async function handleEmailSettingsAction({ admin, shopDomain, adminEmail, formData }) {
  const intent = formData.get("intent");

  if (intent === EMAIL_SETTINGS_INTENTS.SAVE_SMTP)
    return handleSaveSmtp({ shopDomain, formData, intent });

  if (intent === EMAIL_SETTINGS_INTENTS.SAVE_EMAIL_SETTINGS)
    return handleSaveEmailSettings({ shopDomain, formData, intent });

  if (intent === EMAIL_SETTINGS_INTENTS.VERIFY_SMTP)
    return handleVerifySmtp({ shopDomain, intent });

  if (intent === EMAIL_SETTINGS_INTENTS.TEST_EMAIL)
    return handleTestEmail({ shopDomain, formData, intent });

  if (intent === EMAIL_SETTINGS_INTENTS.SAVE_SCOPE)
    return handleSaveScope({ shopDomain, formData, intent });

  if (intent === EMAIL_SETTINGS_INTENTS.SAVE_TEMPLATE)
    return handleSaveTemplate({ shopDomain, formData, intent });

  if (intent === EMAIL_SETTINGS_INTENTS.SEND_TEMPLATE_SAMPLE)
    return handleSendTemplateSample({ shopDomain, adminEmail, formData, intent });

  if (intent === EMAIL_SETTINGS_INTENTS.GET_UPLOAD_URL)
    return handleGetUploadUrl({ admin, formData, intent });

  return json({ error: "Unknown intent" }, { status: 400 });
}

async function handleGetUploadUrl({ admin, formData, intent }) {
  const filename = formData.get("filename")?.trim();
  const mimeType = formData.get("mimeType")?.trim();
  const fileSize = formData.get("fileSize")?.trim();

  if (!filename || !mimeType || !fileSize) {
    return json({ error: "filename, mimeType, and fileSize are required." }, { status: 400 });
  }

  try {
    const response = await admin.graphql(STAGED_UPLOADS_CREATE, {
      variables: {
        input: [{ filename, mimeType, resource: "FILE", fileSize, httpMethod: "POST" }],
      },
    });
    const data = await response.json();
    const target = data?.data?.stagedUploadsCreate?.stagedTargets?.[0];
    const errors = data?.data?.stagedUploadsCreate?.userErrors;

    if (!target) {
      const msg = errors?.[0]?.message || "Failed to create staged upload.";
      return json({ error: msg }, { status: 400 });
    }

    return json({ success: true, intent, url: target.url, parameters: target.parameters, resourceUrl: target.resourceUrl });
  } catch (err) {
    return json({ error: err.message }, { status: 400 });
  }
}
