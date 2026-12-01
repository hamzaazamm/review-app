import { APP_PATHS } from "@/utils/constants/paths";
import {
  BlockStack,
  Box,
  Card,
  Divider,
  Icon,
  Text,
} from "@shopify/polaris";
import {
  CalendarTimeIcon,
  ChevronRightIcon,
  DiscountIcon,
  EmailIcon,
  ImportIcon,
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
import PropTypes from "prop-types";

const QUICK_LINK_GROUPS = [
  {
    label: "Review Collection",
    items: [
      { icon: ImportIcon, label: "Import reviews", desc: "Bring in reviews from CSV or other apps.", path: APP_PATHS.settingsImportReviews },
      { icon: SendIcon, label: "Request reviews", desc: "View and manage sent review request emails.", path: APP_PATHS.settingsRequestReviews },
      { icon: CalendarTimeIcon, label: "Request scheduling", desc: "Set the trigger, delay, and reminder chain.", path: APP_PATHS.settingsRequestScheduling },
      { icon: EmailIcon, label: "Email templates", desc: "Customize the emails customers receive.", path: APP_PATHS.settingsEmails },
      { icon: ProductListIcon, label: "Product management", desc: "Control review visibility per product.", path: APP_PATHS.settingsProductManagement },
      { icon: ThumbsUpIcon, label: "Publishing & moderation", desc: "Auto-publish rules, spam filters, and review gates.", path: APP_PATHS.settingsModeration },
    ],
  },
  {
    label: "Review Display",
    items: [
      { icon: PaintBrushFlatIcon, label: "Branding", desc: "Global colors, radius, and presets for all widgets.", path: APP_PATHS.settingsBranding },
      { icon: StarIcon, label: "Widgets", desc: "Install and customize storefront review blocks.", path: APP_PATHS.settingsWidgets },
    ],
  },
  {
    label: "Discount & Rewards",
    items: [
      { icon: DiscountIcon, label: "Coupon rewards", desc: "Send discount codes when reviews are approved.", path: APP_PATHS.settingsCoupon },
    ],
  },
  {
    label: "General",
    items: [
      { icon: PlanFilledIcon, label: "Plan & Billing", desc: "View your current plan and manage billing.", path: APP_PATHS.plans },
      { icon: NotificationIcon, label: "Admin notifications", desc: "Get alerted when reviews arrive.", path: APP_PATHS.settingsNotifications },
      { icon: SettingsIcon, label: "Advanced", desc: "Data management, danger zone, and export.", path: APP_PATHS.settingsGeneral },
      { icon: QuestionCircleIcon, label: "Support", desc: "Help docs, FAQs, and contact support.", path: APP_PATHS.settingsSupport },
    ],
  },
];

function QuickLinkItem({ icon, label, desc, path, onNavigate }) {
  return (
    <button
      type="button"
      onClick={() => onNavigate(path)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        width: "100%",
        padding: "12px 16px",
        background: "none",
        border: "none",
        cursor: "pointer",
        textAlign: "left",
        borderRadius: "8px",
        transition: "background 0.15s",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = "var(--p-color-bg-surface-hover)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = "none"; }}
    >
      <Box
        background="bg-surface-secondary"
        borderRadius="200"
        padding="150"
      >
        <Icon source={icon} tone="base" />
      </Box>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "2px" }}>
        <Text variant="bodySm" fontWeight="semibold">{label}</Text>
        <Text variant="bodySm" tone="subdued">{desc}</Text>
      </div>
      <Icon source={ChevronRightIcon} tone="subdued" />
    </button>
  );
}

QuickLinkItem.propTypes = {
  icon: PropTypes.elementType.isRequired,
  label: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
  path: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
};

export default function SettingsQuickLinks({ onNavigate }) {
  return (
    <BlockStack gap="400">
      {QUICK_LINK_GROUPS.map((group) => (
        <Card key={group.label} padding="0">
          <Box paddingBlockStart="300" paddingBlockEnd="200" paddingInline="400">
            <Text variant="headingSm" tone="subdued" as="h3">{group.label}</Text>
          </Box>
          <Divider />
          <BlockStack gap="0">
            {group.items.map((item, i) => (
              <Box key={item.label}>
                <QuickLinkItem {...item} onNavigate={onNavigate} />
                {i < group.items.length - 1 && <Box paddingInline="400"><Divider /></Box>}
              </Box>
            ))}
          </BlockStack>
        </Card>
      ))}
    </BlockStack>
  );
}

SettingsQuickLinks.propTypes = {
  onNavigate: PropTypes.func.isRequired,
};
