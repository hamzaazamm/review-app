import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function WidgetsHelpPage() {
  return (
    <HelpArticlePage
      eyebrow="Widget guide"
      title="Add Spark Reviews widgets to your storefront."
      description="Use this guide for the app embed, theme blocks, and the general widget installation flow."
      audience="Merchants setting up Spark Reviews widgets for the first time or troubleshooting missing storefront widgets."
      steps={[
        {
          title: "Enable the app embed",
          body: "Open the Shopify theme editor, go to App embeds, enable Spark Reviews, and save the theme.",
        },
        {
          title: "Add theme blocks",
          body: "Open a product template or compatible page, add a Spark Reviews block, then drag it into the right location.",
        },
        {
          title: "Customize the widget",
          body: "Use the widget editor in the app for behavior and style controls, then refresh the storefront preview.",
        },
      ]}
      issues={[
        {
          title: "Widgets are not visible",
          body: "Confirm the app embed is enabled and that the block is added to the active theme template.",
        },
        {
          title: "A widget looks different",
          body: "Check whether the widget has custom style overrides instead of using global branding defaults.",
        },
      ]}
      relatedGuides={[
        { label: "Reviews Widget", href: PUBLIC_PATHS.helpReviewsWidget },
        { label: "Floating Reviews Tab", href: PUBLIC_PATHS.helpFloatingReviewsTab },
        { label: "Branding", href: PUBLIC_PATHS.helpBranding },
      ]}
    />
  );
}
