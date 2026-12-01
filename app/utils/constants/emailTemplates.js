import { EMAIL_TEMPLATE_MODAL_TABS } from "@/utils/constants/emailTemplateModal";
import { buildModalTemplateHtml, buildModalTemplateSubject } from "@/utils/helpers/emailTemplateModal";

export const REVIEW_REQUEST_SAMPLE_TYPES = EMAIL_TEMPLATE_MODAL_TABS.map((template) => template.type);

export const DISABLED_SELECTED_TEMPLATE_ERROR =
  "A disabled template cannot be used for review request emails. Enable it or select another template.";

export const DEFAULT_EMAIL_TEMPLATES = {
  review_request: {
    subject: "How was your {{shop_name}} order? Share your feedback",
    templateName: "Sample 1",
    isSelected: true,
    bodyHtml: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 32px 24px; color: #202223;">
  <h2 style="margin: 0 0 16px; font-size: 22px; color: #202223;">Hi {{customer_name}},</h2>
  <p style="margin: 0 0 16px; line-height: 1.6;">Thank you for your recent order <strong>{{order_name}}</strong> from <strong>{{shop_name}}</strong>. We hope you're loving it.</p>
  <p style="margin: 0 0 8px; line-height: 1.6;">We'd love to hear what you think about:</p>
  <p style="margin: 0 0 24px; line-height: 1.6; font-weight: 600;">{{products}}</p>
  <p style="text-align: center; margin: 32px 0;">
    <a href="{{review_link}}" style="background: {{primary_color}}; color: #fff; padding: 14px 32px; text-decoration: none; font-weight: 700; font-size: 15px; display: inline-block; letter-spacing: 0.3px;">{{cta_text}}</a>
  </p>
  <p style="margin: 0 0 8px; font-size: 13px; color: #6d7175;">Your feedback helps other shoppers make confident decisions.</p>
  <p style="margin: 0; font-size: 13px; color: #6d7175;">- The {{shop_name}} Team</p>
</div>`,
    delayDays: 14,
  },
  reminder: {
    subject: "Still thinking about it? Your review means a lot, {{customer_name}}",
    bodyHtml: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 32px 24px; color: #202223;">
  <h2 style="margin: 0 0 16px; font-size: 22px; color: #202223;">Hi {{customer_name}},</h2>
  <p style="margin: 0 0 16px; line-height: 1.6;">We noticed you haven't left a review for your order from <strong>{{shop_name}}</strong> yet. No worries, it only takes a minute.</p>
  <p style="margin: 0 0 24px; line-height: 1.6; font-weight: 600;">{{products}}</p>
  <p style="text-align: center; margin: 32px 0;">
    <a href="{{review_link}}" style="background: {{primary_color}}; color: #fff; padding: 14px 32px; text-decoration: none; font-weight: 700; font-size: 15px; display: inline-block; letter-spacing: 0.3px;">{{cta_text}}</a>
  </p>
  <p style="margin: 0 0 8px; font-size: 13px; color: #6d7175;">This is our last reminder. We appreciate your support.</p>
  <p style="margin: 0; font-size: 13px; color: #6d7175;">- The {{shop_name}} Team</p>
</div>`,
    delayDays: 7,
  },
  reminder_2: {
    subject: buildModalTemplateSubject({ type: "reminder_2", reviewType: "product" }),
    bodyHtml: buildModalTemplateHtml({
      type: "reminder_2",
      reviewType: "product",
      reviewTrigger: "stars",
      showStarsHelpText: true,
    }),
    templateName: "Sample 3",
    delayDays: 14,
  },
  reminder_3: {
    subject: buildModalTemplateSubject({ type: "reminder_3", reviewType: "product" }),
    bodyHtml: buildModalTemplateHtml({
      type: "reminder_3",
      reviewType: "product",
      reviewTrigger: "stars",
      showStarsHelpText: true,
    }),
    templateName: "Sample 4",
    delayDays: 21,
  },
  coupon: {
    subject: "A thank-you gift from {{shop_name}} - {{coupon_discount}} off your next order",
    bodyHtml: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 32px 24px; color: #202223;">
  <h2 style="margin: 0 0 16px; font-size: 22px; color: #202223;">Thank you, {{customer_name}}.</h2>
  <p style="margin: 0 0 16px; line-height: 1.6;">We really appreciate you sharing your review with the <strong>{{shop_name}}</strong> community. As a thank you, here's a special discount just for you:</p>
  <div style="text-align: center; margin: 32px 0;">
    <span style="font-size: 30px; font-weight: 800; letter-spacing: 6px; background: #f5f5f5; padding: 18px 36px; display: inline-block; border: 2px dashed #000; border-radius: 4px;">{{coupon_code}}</span>
    <p style="margin: 12px 0 0; font-size: 15px; color: #555; font-weight: 600;">Save {{coupon_discount}} on your next purchase</p>
  </div>
  <p style="margin: 0 0 8px; font-size: 13px; color: #6d7175;">Use this code at checkout. Limited time offer.</p>
  <p style="margin: 0; font-size: 13px; color: #6d7175;">- The {{shop_name}} Team</p>
</div>`,
    delayDays: 0,
  },
};
