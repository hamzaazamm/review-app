import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function HelpPage() {
  return (
    <HelpArticlePage
      eyebrow="Product Management"
      title="Control product-level review visibility."
      description="Product Management lets you review product stats and control which products show reviews."
      audience="Merchants managing large catalogs or products that should temporarily hide reviews."
      steps={[
        { title: "Open Product Management", body: "Go to Settings, then Product Management, and search or filter the product list." },
        { title: "Set product visibility", body: "Mark products active or inactive depending on whether reviews should display on the storefront." },
        { title: "Review product details", body: "Open a product detail page to review product-level rating, review count, and related reviews." },
      ]}
      issues={[
        { title: "A product shows the wrong count", body: "Refresh after moderation changes so product stats and storefront metafields resync." },
        { title: "A hidden product still shows reviews", body: "Confirm the active theme is using Spark Reviews widgets and the product status saved correctly." },
      ]}
      relatedGuides={[
        { label: "Docs hub", href: PUBLIC_PATHS.docs },
        { label: "Widget setup guide", href: PUBLIC_PATHS.helpWidgets },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
