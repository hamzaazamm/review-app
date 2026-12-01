export const PORT_OPTIONS = [
    { label: "587 (STARTTLS)", value: "587" },
    { label: "465 (SSL)", value: "465" },
    { label: "25 (Unencrypted)", value: "25" },
];

export const ENCRYPTION_OPTIONS = [
    { label: "STARTTLS (recommended)", value: "STARTTLS" },
    { label: "SSL / TLS", value: "SSL" },
    { label: "None", value: "None" },
];

export const PORT_ENCRYPTION_MAP = {
    "587": "STARTTLS",
    "465": "SSL",
    "25": "None",
};

export const SMTP_PROVIDERS = [
    { value: "gmail",    label: "Gmail",                  host: "smtp.gmail.com",                          port: "587", encryption: "STARTTLS" },
    { value: "outlook",  label: "Outlook / Office 365",   host: "smtp.office365.com",                      port: "587", encryption: "STARTTLS" },
    { value: "yahoo",    label: "Yahoo Mail",             host: "smtp.mail.yahoo.com",                     port: "587", encryption: "STARTTLS" },
    { value: "zoho",     label: "Zoho Mail",              host: "smtp.zoho.com",                           port: "587", encryption: "STARTTLS" },
    { value: "sendgrid", label: "SendGrid",               host: "smtp.sendgrid.net",                       port: "587", encryption: "STARTTLS" },
    { value: "mailgun",  label: "Mailgun",                host: "smtp.mailgun.org",                        port: "587", encryption: "STARTTLS" },
    { value: "ses",      label: "Amazon SES (US East)",   host: "email-smtp.us-east-1.amazonaws.com",      port: "587", encryption: "STARTTLS" },
    { value: "custom",   label: "Custom / Other",         host: null,                                      port: null,  encryption: null       },
];

export const SMTP_PROVIDER_OPTIONS = SMTP_PROVIDERS.map((p) => ({ label: p.label, value: p.value }));

export const SMTP_PROVIDER_TIPS = {
    gmail:    "Use an App Password — not your regular password. Go to Google Account → Security → 2-Step Verification → App Passwords.",
    outlook:  "Use your full Microsoft account email as the username and your Microsoft account password (or an app-specific password if MFA is enabled).",
    yahoo:    "Enable 'Allow apps that use less secure sign-in' in Yahoo Account Security, or generate an app password if you use 2-Step Verification.",
    zoho:     "Use your Zoho email address as the username. If you have two-factor authentication enabled, generate an app-specific password in your Zoho account.",
    sendgrid: "Username is always apikey (literally). Password is your SendGrid API key — generate one under Settings → API Keys with Mail Send permission.",
    mailgun:  "Username is your Mailgun SMTP login (postmaster@yourdomain.mailgun.org). Password is your Mailgun SMTP password from the domain dashboard.",
    ses:      "Create SMTP credentials in the AWS Console under SES → SMTP Settings. The username and password are different from your AWS access keys.",
    custom:   null,
};

export const DELAY_OPTIONS = Array.from({ length: 30 }, (_, i) => ({
    label: `${i + 1} day${i > 0 ? "s" : ""}`,
    value: String(i + 1),
}));

export const DELAY_AMOUNT_OPTIONS = Array.from({ length: 30 }, (_, i) => ({
    label: String(i + 1),
    value: String(i + 1),
}));

export const IMMEDIATELY_VALUE = "0";

export const SEND_DELAY_OPTIONS = [
  { label: "Immediately", value: IMMEDIATELY_VALUE },
  ...Array.from({ length: 30 }, (_, i) => ({
    label: String(i + 1),
    value: String(i + 1),
  })),
];

export const DELAY_UNIT_OPTIONS = [
    { label: "Hours", value: "hours" },
    { label: "Days", value: "days" },
];

export const TRIGGER_OPTIONS = [
    { label: "Order created", value: "created" },
    { label: "Order paid", value: "paid" },
    { label: "Order fulfilled", value: "fulfilled" },
    { label: "Order delivered", value: "delivered" },
    { label: "Order archived", value: "archived" },
];

export const TRIGGER_LABELS = TRIGGER_OPTIONS.reduce((labels, option) => ({
    ...labels,
    [option.value]: option.label,
}), {});

export const REQUEST_SCOPE_OPTIONS = [
    { label: "One email per order (all products in one email)", value: "order" },
    { label: "One email per product", value: "product" },
];

export const MAX_PRODUCTS_OPTIONS = Array.from({ length: 10 }, (_, i) => ({
    label: i === 0 ? "1 product" : `${i + 1} products`,
    value: String(i + 1),
}));

export const TEMPLATE_LABELS = {
    review_request: "Review Request",
    reminder: "Reminder",
    coupon: "Coupon Reward",
};

export const EMAIL_TEMPLATE_TYPES = ["review_request", "reminder", "coupon"];

export const TEMPLATE_DESCRIPTIONS = {
    review_request: "Sent after order fulfillment once the delay period has passed.",
    reminder: "Follow-up sent if the customer hasn't reviewed yet.",
    coupon: "Reward email with discount code sent after admin approves a review.",
};

export const TEMPLATE_VARIABLES = [
    { name: "{{customer_name}}", desc: "Customer's first name" },
    { name: "{{shop_name}}", desc: "Your store name" },
    { name: "{{order_name}}", desc: "Order number, e.g. #1001" },
    { name: "{{products}}", desc: "Linked product names" },
    { name: "{{review_link}}", desc: "CTA link (first product)" },
    { name: "{{logo_url}}", desc: "Branding logo URL" },
    { name: "{{primary_color}}", desc: "Branding primary color" },
    { name: "{{cta_text}}", desc: "CTA button label" },
    { name: "{{coupon_code}}", desc: "Discount code (coupon only)" },
    { name: "{{coupon_discount}}", desc: "Discount amount (coupon only)" },
];

export const REQUEST_STATUS_LABELS = {
    pending: "Queued",
    sent: "Sent",
    viewed: "Opened",
    clicked: "Clicked",
    reviewed: "Reviewed",
    failed: "Failed",
    expired: "Expired",
    skipped: "Skipped",
};

export const REQUEST_STATUS_BADGE_TONES = {
    pending: "attention",
    sent: "info",
    viewed: "info",
    clicked: "warning",
    reviewed: "success",
    failed: "critical",
    expired: "subdued",
    skipped: "subdued",
};

export const REQUEST_STATUS_FILTER_OPTIONS = [
    { label: "All", value: "all" },
    { label: "Queued", value: "pending" },
    { label: "Sent", value: "sent" },
    { label: "Opened", value: "viewed" },
    { label: "Clicked", value: "clicked" },
    { label: "Reviewed", value: "reviewed" },
    { label: "Failed", value: "failed" },
    { label: "Expired", value: "expired" },
    { label: "Skipped", value: "skipped" },
];

export const TOKEN_EXPIRY_DAYS = 30;

export const REQUEST_HISTORY_PAGE_SIZE = 10;
export const SEARCH_DEBOUNCE_MS = 350;

export const SCHEDULING_INTENTS = {
  SAVE: "save_schedule",
};

export const EMAIL_SETTINGS_INTENTS = {
  SAVE_SMTP: "save_smtp",
  SAVE_EMAIL_SETTINGS: "save_email_settings",
  VERIFY_SMTP: "verify_smtp",
  TEST_EMAIL: "test_email",
  SAVE_SCOPE: "save_scope",
  SAVE_TEMPLATE: "save_template",
  SEND_TEMPLATE_SAMPLE: "send_template_sample",
  GET_UPLOAD_URL: "get_upload_url",
};

export const REQUEST_REVIEWS_INTENTS = {
  RESEND: "resend_request",
  PROCESS_NOW: "process_now",
  RETRY_FAILED: "retry_failed",
  BULK_RESEND: "bulk_resend",
};

export const ACTIVITY_LABELS = {
  reviewed: "Reviewed",
  clicked: "Clicked",
  viewed: "Opened",
  pending: "Queued",
  skipped: "Skipped",
};

export const REQUEST_HISTORY_TABLE_HEADINGS = [
  { title: "Order" },
  { title: "Customer" },
  { title: "Product" },
  { title: "Status" },
  { title: "Scheduled send" },
  { title: "Created" },
  { title: "Last activity" },
  { title: "Actions", alignment: "end" },
];

export const REQUEST_HISTORY_SEARCH_PLACEHOLDER = "Search order, customer, or product";

export const EMPTY_STATE_IMAGE = "/images/empty-request-reviews.svg";
export const EMPTY_STATE_IMAGE_FALLBACK =
  "https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png";
