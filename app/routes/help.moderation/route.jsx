import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function HelpPage() {
  return (
    <HelpArticlePage
      eyebrow="Publishing and Moderation"
      title="Control what reviews appear on your storefront."
      description="Moderation settings decide whether reviews publish automatically, wait for approval, or get held by spam rules."
      audience="Merchants who want control over review quality, spam, and publishing speed."
      steps={[
        { title: "Choose publishing mode", body: "Use auto-publish for immediate publishing or manual moderation to review every submission first." },
        { title: "Set quality rules", body: "Configure minimum rating, blocked keywords, verified-buyer requirements, and duplicate protection." },
        { title: "Review pending submissions", body: "Use the Reviews page to approve, reject, archive, mark spam, or reply publicly." },
      ]}
      issues={[
        { title: "Reviews stay pending", body: "Check whether manual moderation or minimum-rating rules are holding the submission." },
        { title: "Spam gets through", body: "Add stronger blocked keywords, minimum length rules, and enable the honeypot field in Write a Review." },
      ]}
      relatedGuides={[
        { label: "Docs hub", href: PUBLIC_PATHS.docs },
        { label: "Widget setup guide", href: PUBLIC_PATHS.helpWidgets },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
