import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function WidgetHelpPage() {
  return (
    <HelpArticlePage
      eyebrow="Floating Reviews Tab"
      title="Add a floating review launcher across the storefront."
      description="The Floating Reviews Tab is an app embed that opens a popup for reviews, rating breakdown, search, filters, and write-review actions."
      audience="Merchants who want persistent social proof without taking page space."
      steps={[
        { title: "Enable the app embed", body: "Open App embeds in the theme editor, enable Spark Reviews, and save." },
        { title: "Customize tab and popup", body: "Choose tab text, colors, popup layout, review display fields, and mobile or desktop behavior." },
        { title: "Connect Write a Review", body: "Add a Write a Review block on product pages if you want the popup CTA to open the review modal." },
      ]}
      issues={[
        { title: "The tab is hidden", body: "Check the widget visibility settings, device rules, and whether the app embed is enabled." },
        { title: "Write Review CTA is missing", body: "The CTA appears only when a Write a Review block is registered on the page." },
      ]}
      relatedGuides={[
        { label: "Widget setup guide", href: PUBLIC_PATHS.helpWidgets },
        { label: "Branding", href: PUBLIC_PATHS.helpBranding },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
