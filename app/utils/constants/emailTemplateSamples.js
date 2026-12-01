const baseCardStyle = "font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 32px 24px; color: #202223;";
const ctaStyle = "background: {{primary_color}}; color: #fff; padding: 14px 32px; text-decoration: none; font-weight: 700; font-size: 15px; display: inline-block; border-radius: 8px;";

export const EMAIL_TEMPLATE_SAMPLES = [
    {
        id: "default-review-request",
        label: "Default Review Request",
        tone: "Clean and reliable",
        bestFor: "A safe default for most stores",
        subject: "How was your {{shop_name}} order, {{customer_name}}?",
        bodyHtml: `<div style="${baseCardStyle}">
  <p style="margin: 0 0 20px;">
    <img src="{{logo_url}}" alt="{{shop_name}}" style="max-width: 140px; height: auto;">
  </p>
  <h2 style="margin: 0 0 16px; font-size: 22px;">Hi {{customer_name}},</h2>
  <p style="margin: 0 0 16px; line-height: 1.6;">Thank you for your recent order <strong>{{order_name}}</strong> from <strong>{{shop_name}}</strong>.</p>
  <p style="margin: 0 0 8px; line-height: 1.6;">We would love to hear what you think about:</p>
  <p style="margin: 0 0 24px; line-height: 1.6; font-weight: 600;">{{products}}</p>
  <p style="text-align: center; margin: 32px 0;">
    <a href="{{review_link}}" style="${ctaStyle}">{{cta_text}}</a>
  </p>
  <p style="margin: 0; font-size: 13px; color: #6d7175;">Your feedback helps other shoppers make confident decisions.</p>
  <p style="margin: 12px 0 0; font-size: 13px; color: #6d7175;">- The {{shop_name}} Team</p>
</div>`,
    },
    {
        id: "friendly-followup",
        label: "Friendly Follow-up",
        tone: "Warm and personal",
        bestFor: "Lifestyle and boutique brands",
        subject: "{{customer_name}}, can you share a quick review?",
        bodyHtml: `<div style="${baseCardStyle}">
  <h2 style="margin: 0 0 16px; font-size: 24px;">A quick favor, {{customer_name}}</h2>
  <p style="margin: 0 0 16px; line-height: 1.7;">We hope your order <strong>{{order_name}}</strong> from <strong>{{shop_name}}</strong> arrived safely.</p>
  <p style="margin: 0 0 16px; line-height: 1.7;">Your review for <strong>{{products}}</strong> helps us improve and helps future customers shop with confidence.</p>
  <p style="text-align: center; margin: 32px 0;">
    <a href="{{review_link}}" style="${ctaStyle}">{{cta_text}}</a>
  </p>
  <p style="margin: 0; font-size: 13px; color: #6d7175;">It only takes a minute. Thank you for supporting {{shop_name}}.</p>
</div>`,
    },
    {
        id: "product-focused",
        label: "Product Focused",
        tone: "Simple and direct",
        bestFor: "Stores that want product-first copy",
        subject: "Review your recent purchase from {{shop_name}}",
        bodyHtml: `<div style="${baseCardStyle}">
  <h2 style="margin: 0 0 16px; font-size: 22px;">How did everything work out?</h2>
  <p style="margin: 0 0 16px; line-height: 1.6;">Hi {{customer_name}}, your feedback on order <strong>{{order_name}}</strong> would mean a lot.</p>
  <div style="border: 1px solid #e1e3e5; border-radius: 10px; padding: 16px; margin: 24px 0;">
    <p style="margin: 0 0 8px; font-size: 13px; color: #6d7175;">Products to review</p>
    <p style="margin: 0; font-weight: 700;">{{products}}</p>
  </div>
  <p style="text-align: center; margin: 32px 0;">
    <a href="{{review_link}}" style="${ctaStyle}">{{cta_text}}</a>
  </p>
  <p style="margin: 0; font-size: 13px; color: #6d7175;">Thanks for shopping with {{shop_name}}.</p>
</div>`,
    },
    {
        id: "verified-buyer",
        label: "Verified Buyer",
        tone: "Trust building",
        bestFor: "Highlighting verified email-token reviews",
        subject: "Your verified review link for {{shop_name}}",
        bodyHtml: `<div style="${baseCardStyle}">
  <h2 style="margin: 0 0 16px; font-size: 22px;">Leave a verified review</h2>
  <p style="margin: 0 0 16px; line-height: 1.6;">Hi {{customer_name}}, this secure link is connected to your order <strong>{{order_name}}</strong>.</p>
  <p style="margin: 0 0 16px; line-height: 1.6;">When you review <strong>{{products}}</strong> through this email, your review can appear as a verified review.</p>
  <p style="text-align: center; margin: 32px 0;">
    <a href="{{review_link}}" style="${ctaStyle}">{{cta_text}}</a>
  </p>
  <p style="margin: 0; font-size: 13px; color: #6d7175;">This link is unique to your order from {{shop_name}}.</p>
</div>`,
    },
    {
        id: "coupon-thank-you",
        label: "Coupon Thank-you",
        tone: "Reward oriented",
        bestFor: "Coupon reward emails",
        subject: "Thanks from {{shop_name}} - use {{coupon_code}}",
        bodyHtml: `<div style="${baseCardStyle}">
  <h2 style="margin: 0 0 16px; font-size: 22px;">Thank you, {{customer_name}}</h2>
  <p style="margin: 0 0 16px; line-height: 1.6;">We appreciate your review and your support for <strong>{{shop_name}}</strong>.</p>
  <div style="text-align: center; margin: 32px 0;">
    <div style="display: inline-block; border: 2px dashed #202223; padding: 18px 32px; font-size: 28px; font-weight: 800; letter-spacing: 4px;">{{coupon_code}}</div>
    <p style="margin: 12px 0 0; font-weight: 600;">Save {{coupon_discount}} on your next order.</p>
  </div>
  <p style="text-align: center; margin: 32px 0;">
    <a href="{{review_link}}" style="${ctaStyle}">Shop again</a>
  </p>
</div>`,
    },
];
