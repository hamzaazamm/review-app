import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function HelpCouponRewardsPage() {
  return (
    <HelpArticlePage
      eyebrow="Discount & Rewards"
      title="Reward customers for leaving reviews."
      description="Coupon rewards send discount incentives to eligible reviewers after reviews are approved, helping encourage more reviews and repeat purchases."
      audience="Spark Pro merchants who want to reward customers after approved reviews."
      steps={[
        {
          title: "Enable coupon rewards",
          body: "Open Settings -> Coupon Rewards and configure the reward settings for your store.",
        },
        {
          title: "Configure email delivery",
          body: "Coupon reward emails use the same verified SMTP settings configured in Email Settings.",
        },
        {
          title: "Control product eligibility",
          body: "Use Product Management to prepare product-level coupon reward eligibility where needed.",
        },
        {
          title: "Approve eligible reviews",
          body: "When an eligible review is approved, Spark Reviews can create the reward code and send it to the reviewer.",
        },
      ]}
      issues={[
        {
          title: "Coupon was not sent",
          body: "Check that coupon rewards are enabled, SMTP is configured, the review has a customer email, and the product is eligible for rewards.",
        },
        {
          title: "Customer did not receive the reward email",
          body: "Verify SMTP delivery in Email Settings and check whether the reviewer's email address is valid.",
        },
      ]}
      relatedGuides={[
        { label: "Docs hub", href: PUBLIC_PATHS.docs },
        { label: "Email templates guide", href: PUBLIC_PATHS.helpEmailTemplates },
        { label: "Product management guide", href: PUBLIC_PATHS.helpProductManagement },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
