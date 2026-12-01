import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function WidgetHelpPage() {
  return (
    <HelpArticlePage
      eyebrow="Reviews Widget"
      title="Display full product reviews on the storefront."
      description="The Reviews Widget shows product reviews with ratings, filters, sorting, photos, videos, replies, and pagination."
      audience="Merchants who want a full review section on product pages."
      steps={[
        { title: "Add the block to a product template", body: "In the theme editor, add the Reviews Widget block to the product template where reviews should appear." },
        { title: "Choose layout and display settings", body: "Configure grid, list, or carousel layout, then choose which review details and controls to show." },
        { title: "Check live data", body: "Confirm reviews and rating breakdown load through the storefront app proxy after saving." },
      ]}
      issues={[
        { title: "No reviews appear", body: "Check that the product has published reviews and that product visibility is active in Product Management." },
        { title: "Progress bars or filters look wrong", body: "Refresh the theme preview and confirm the latest app embed assets are published." },
      ]}
      relatedGuides={[
        { label: "Widget setup guide", href: PUBLIC_PATHS.helpWidgets },
        { label: "Branding", href: PUBLIC_PATHS.helpBranding },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
