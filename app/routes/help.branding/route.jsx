import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function HelpPage() {
  return (
    <HelpArticlePage
      eyebrow="Branding"
      title="Make Spark Reviews match your storefront."
      description="Branding controls global widget colors, radius, and default styling across the app."
      audience="Merchants who want consistent review widget styling across the storefront."
      steps={[
        { title: "Open Branding settings", body: "Go to Settings, then Branding, and review the current global widget colors." },
        { title: "Update global defaults", body: "Choose star, accent, text, background, border, and radius values that match your theme." },
        { title: "Save and test storefront", body: "Save changes, then refresh the storefront and check widgets that use branding defaults." },
      ]}
      issues={[
        { title: "One widget did not change", body: "That widget likely has custom style overrides. Open its Customize page and reset it to branding defaults." },
        { title: "Storefront still shows old colors", body: "Refresh the theme preview and confirm the app embed is enabled on the active theme." },
      ]}
      relatedGuides={[
        { label: "Docs hub", href: PUBLIC_PATHS.docs },
        { label: "Widget setup guide", href: PUBLIC_PATHS.helpWidgets },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
