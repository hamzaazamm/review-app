import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function WidgetHelpPage() {
  return (
    <HelpArticlePage
      eyebrow="Write a Review"
      title="Let customers submit reviews from the product page."
      description="The Write a Review block opens a configurable review form with rating, text, optional media, consent, and spam protection."
      audience="Merchants who want customers to submit reviews directly from the storefront."
      steps={[
        { title: "Add the block to a product page", body: "Place the Write a Review block near the product form or reviews section." },
        { title: "Configure fields and validation", body: "Choose required fields, image upload limits, consent text, and spam honeypot protection." },
        { title: "Test a submission", body: "Submit a test review and confirm moderation rules decide whether it publishes or stays pending." },
      ]}
      issues={[
        { title: "The button does not open", body: "Confirm the app embed is enabled and the block is present on the active product template." },
        { title: "Media does not show later", body: "Check that image upload is enabled and the review widgets have image display enabled." },
      ]}
      relatedGuides={[
        { label: "Widget setup guide", href: PUBLIC_PATHS.helpWidgets },
        { label: "Branding", href: PUBLIC_PATHS.helpBranding },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
