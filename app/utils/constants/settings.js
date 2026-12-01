import { APP_PATHS } from "@/utils/constants/paths";
import {
  CalendarTimeIcon,
  DiscountIcon,
  EmailIcon,
  ImportIcon,
  LanguageIcon,
  NotificationIcon,
  PaintBrushFlatIcon,
  PlanFilledIcon,
  ProductListIcon,
  QuestionCircleIcon,
  SendIcon,
  SettingsIcon,
  StarIcon,
  ThumbsUpIcon,
} from "@shopify/polaris-icons";

export const SETTINGS_NAV_GROUPS = [
  {
    label: "REVIEW COLLECTION",
    items: [
      {
        label: "Import reviews",
        path: APP_PATHS.settingsImportReviews,
        activePaths: [
          APP_PATHS.settingsImportReviews,
          APP_PATHS.settingsImportApps,
          APP_PATHS.settingsImportExport,
        ],
        icon: ImportIcon,
      },
      { label: "Request reviews", path: APP_PATHS.settingsRequestReviews, icon: SendIcon },
      { label: "Request scheduling", path: APP_PATHS.settingsRequestScheduling, icon: CalendarTimeIcon },
      { label: "Email templates", path: APP_PATHS.settingsEmails, icon: EmailIcon },
      { label: "Product management", path: APP_PATHS.settingsProductManagement, icon: ProductListIcon },
      { label: "Publishing and moderation", path: APP_PATHS.settingsModeration, icon: ThumbsUpIcon },
    ],
  },
  {
    label: "REVIEW DISPLAY",
    items: [
      { label: "Branding", path: APP_PATHS.settingsBranding, icon: PaintBrushFlatIcon },
      { label: "Widgets", path: APP_PATHS.settingsWidgets, icon: StarIcon },
    ],
  },
  {
    label: "DISCOUNT AND REWARDS",
    items: [
      { label: "Coupons", path: APP_PATHS.settingsCoupon, icon: DiscountIcon },
    ],
  },
  {
    label: "GENERAL",
    items: [
      { label: "Plan", path: APP_PATHS.plans, icon: PlanFilledIcon },
      { label: "Language", path: APP_PATHS.settingsLanguage, icon: LanguageIcon },
      { label: "Admin notifications", path: APP_PATHS.settingsNotifications, icon: NotificationIcon },
      { label: "Advanced", path: APP_PATHS.settingsGeneral, icon: SettingsIcon },
      { label: "Support", path: APP_PATHS.settingsSupport, icon: QuestionCircleIcon },
    ],
  },
];

export const SETTINGS_NAV_ITEMS = SETTINGS_NAV_GROUPS.flatMap((group) => group.items);

export const PRODUCT_PAGE_SIZE = 10;

export const PRODUCT_SORT_OPTIONS = [
  { label: "Review Count", value: "reviews asc", directionLabel: "Low to High" },
  { label: "Review Count", value: "reviews desc", directionLabel: "High to Low" },
  { label: "Avg Rating", value: "rating asc", directionLabel: "Low to High" },
  { label: "Avg Rating", value: "rating desc", directionLabel: "High to Low" },
  { label: "Product Title", value: "title asc", directionLabel: "A-Z" },
  { label: "Product Title", value: "title desc", directionLabel: "Z-A" },
];

export const PRODUCT_TAB_LABELS = ["All Products", "Active", "Inactive", "Has Reviews", "No Reviews"];

export const PRODUCT_EMPTY_STATES = {
  noProducts: {
    heading: "No products found",
    description: "Add products to your Shopify store first.",
  },
  noActive: {
    heading: "No active products",
    description: "All products are currently set to inactive.",
  },
  noInactive: {
    heading: "No inactive products",
    description: "All products are currently active.",
  },
  noHasReviews: {
    heading: "No products with reviews",
    description: "No products have received any reviews yet.",
  },
  noNoReviews: {
    heading: "All products have reviews",
    description: "Every product has at least one review.",
  },
  noMatch: {
    heading: "No products match your filters",
    description: "Try adjusting your search or filters.",
  },
};

export const PRODUCT_DETAIL_REVIEW_HEADINGS = [
  { title: "Customer" },
  { title: "Rating" },
  { title: "Comment" },
  { title: "Status" },
  { title: "Date" },
  { title: "Actions" },
];

export const SEO_REVIEW_METAFIELDS = [
  {
    key: "reviews.rating",
    description: "Product average star rating (scale 1-5)",
  },
  {
    key: "reviews.rating_count",
    description: "Total published review count",
  },
];
