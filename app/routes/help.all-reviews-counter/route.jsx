import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function WidgetHelpPage() {
  return (
    <HelpArticlePage
      eyebrow="All Reviews Counter"
      title="Show store-wide review totals anywhere."
      description="The All Reviews Counter displays total review count, average rating, and optional social proof text across the store."
      audience="Merchants adding broad social proof to homepages, landing pages, or content sections."
      steps={[
        { title: "Add the counter block", body: "Place the All Reviews Counter on a compatible section such as homepage, landing page, or product page." },
        { title: "Choose layout and display", body: "Select badge, inline, or stacked layout and choose which rating/count details to show." },
        { title: "Check store-wide stats", body: "Confirm the counter loads total published review stats from the storefront app proxy." },
      ]}
      issues={[
        { title: "Counter is empty", body: "If there are no published reviews, check the empty-state and visibility mode settings." },
        { title: "Border or layout looks different", body: "Check the layout setting and whether custom styles override global branding." },
      ]}
      relatedGuides={[
        { label: "Widget setup guide", href: PUBLIC_PATHS.helpWidgets },
        { label: "Branding", href: PUBLIC_PATHS.helpBranding },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
