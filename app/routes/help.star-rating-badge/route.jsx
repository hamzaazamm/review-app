import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function WidgetHelpPage() {
  return (
    <HelpArticlePage
      eyebrow="Star Rating Badge"
      title="Show product rating near the product title."
      description="The Star Rating Badge displays compact stars, average rating, and review count on product pages."
      audience="Merchants adding quick social proof near price, title, or add-to-cart areas."
      steps={[
        { title: "Add the badge block", body: "Place the Star Rating Badge near the product title or price in the theme editor." },
        { title: "Set display rules", body: "Choose whether to always show the badge or hide it when the product has no reviews." },
        { title: "Configure click behavior", body: "Optionally make the badge scroll to the Reviews Widget on the same product page." },
      ]}
      issues={[
        { title: "Alignment does not look right", body: "Check the containing theme section width and alignment, then adjust the badge alignment setting." },
        { title: "Badge shows no reviews", body: "Confirm the product has published reviews and that storefront stats are synced." },
      ]}
      relatedGuides={[
        { label: "Widget setup guide", href: PUBLIC_PATHS.helpWidgets },
        { label: "Branding", href: PUBLIC_PATHS.helpBranding },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
