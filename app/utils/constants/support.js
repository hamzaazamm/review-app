import { APP_PATHS, PUBLIC_PATHS } from "@/utils/constants/paths";
import {
  EmailIcon,
  ImportIcon,
  LayoutSectionIcon,
  NotificationIcon,
  PaintBrushFlatIcon,
  ProductListIcon,
  SendIcon,
  ThumbsUpIcon,
} from "@shopify/polaris-icons";

export const HELP_TOPICS = [
  {
    label: "Widget setup",
    href: PUBLIC_PATHS.helpWidgets,
    desc: "Add review blocks to your storefront theme",
    icon: LayoutSectionIcon,
  },
  {
    label: "Request reviews",
    href: PUBLIC_PATHS.helpRequestReviews,
    desc: "Set up automated post-purchase emails",
    icon: SendIcon,
  },
  {
    label: "Email templates",
    href: PUBLIC_PATHS.helpEmailTemplates,
    desc: "Choose request samples and preview email content",
    icon: EmailIcon,
  },
  {
    label: "Moderation",
    href: PUBLIC_PATHS.helpModeration,
    desc: "Approve, reject, filter, and manage reviews",
    icon: ThumbsUpIcon,
  },
  {
    label: "Admin notifications",
    href: PUBLIC_PATHS.helpNotifications,
    desc: "Get alerts for new and negative reviews",
    icon: NotificationIcon,
  },
  {
    label: "Branding",
    href: PUBLIC_PATHS.helpBranding,
    desc: "Match widget colours to your store",
    icon: PaintBrushFlatIcon,
  },
  {
    label: "Product management",
    href: PUBLIC_PATHS.helpProductManagement,
    desc: "Control per-product review visibility",
    icon: ProductListIcon,
  },
];

export const QUICK_LINKS = [
  { label: "Email templates & SMTP", href: APP_PATHS.settingsEmails, icon: EmailIcon },
  { label: "Request scheduling", href: APP_PATHS.settingsRequestScheduling, icon: SendIcon },
  { label: "Moderation rules", href: APP_PATHS.settingsModeration, icon: ThumbsUpIcon },
  { label: "Admin notifications", href: APP_PATHS.settingsNotifications, icon: NotificationIcon },
  { label: "Import reviews", href: APP_PATHS.settingsImportReviews, icon: ImportIcon },
];

export const FAQS = [
  {
    q: "Reviews are not showing on my storefront - what should I check?",
    a: "Make sure the Spark Reviews app embed is enabled in your theme (Shopify admin -> Online Store -> Themes -> Customize -> App embeds). Then confirm a review block has been added to your product page template and the product is set to Active under Settings -> Product management.",
  },
  {
    q: "How do I send automatic review request emails?",
    a: "Configure and verify SMTP under Settings -> Email Settings, save an active selected request sample in Email Templates, then enable timing under Settings -> Request scheduling. Requests are queued when the configured order trigger matches and sent after the selected delay.",
  },
  {
    q: "Can I import reviews from another app?",
    a: "Yes - Spark Pro supports import from Judge.me and AliExpress, plus manual CSV import. Go to Settings -> Import Reviews to get started.",
  },
  {
    q: "What's included in Spark Pro vs Spark Starter?",
    a: "Spark Starter includes up to 200 reviews and the core reviews widget. Spark Pro adds unlimited reviews, advanced widget styles, auto-publish rules, review request emails, coupon rewards, CSV import/export, analytics, and priority support. See Plans for a full comparison.",
  },
  {
    q: "How do I edit or correct a customer review?",
    a: "Review editing is available on Spark Pro. Open the review from the Reviews list and click Edit - rating, name, title, and body are all editable.",
  },
  {
    q: "Why did my test subscription show a real charge?",
    a: "Development stores require a $0 test plan created in your Shopify Partner Dashboard. Once that plan exists, the subscription flow runs without any real charge.",
  },
];
