import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function HelpAnalyticsPage() {
  return (
    <HelpArticlePage
      eyebrow="Analytics"
      title="Understand how your reviews are performing."
      description="The Analytics dashboard gives you a full picture of review collection, product ratings, request conversions, and customer engagement — all in one place."
      audience="Merchants who want to understand review quality, track email request performance, and identify top-reviewed products."
      steps={[
        {
          title: "Review your KPI cards",
          body: "The top row shows total reviews, published count, pending moderation, average rating, response rate (reviews with a public reply), and the percentage from verified buyers.",
        },
        {
          title: "Use date presets to filter",
          body: "The date selector in the top-right lets you filter all charts to a specific period: last 7 days, 30 days, 90 days, 12 months, or all time.",
        },
        {
          title: "Check your request funnel",
          body: "The Request Funnel card shows how many review request emails were sent, how many customers opened and clicked them, and how many resulted in an actual review. Use this to gauge email effectiveness.",
        },
        {
          title: "Identify top products",
          body: "Top Reviewed Products shows which products receive the most reviews and their average ratings. Click any product name to drill into its reviews.",
        },
        {
          title: "Track review sources",
          body: "Review Sources breaks down where reviews came from: organic widget submissions, email requests, or CSV imports.",
        },
      ]}
      issues={[
        {
          title: "Request funnel shows 0 sent",
          body: "Review requests are only sent when email scheduling is enabled and SMTP is configured. Check Request Scheduling and Email Settings.",
        },
        {
          title: "Open/click rate is low",
          body: "Try a different email template or subject line in Email Templates. Subject lines with the customer name or product name tend to perform better.",
        },
        {
          title: "Analytics data looks wrong",
          body: "Analytics respects the selected date filter. Make sure you are viewing the correct period. All time is selected by default.",
        },
      ]}
      relatedGuides={[
        { label: "Request reviews guide", href: PUBLIC_PATHS.helpRequestReviews },
        { label: "Email templates guide", href: PUBLIC_PATHS.helpEmailTemplates },
        { label: "Docs hub", href: PUBLIC_PATHS.docs },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
