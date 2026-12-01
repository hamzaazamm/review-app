import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function HelpPage() {
  return (
    <HelpArticlePage
      eyebrow="Admin Notifications"
      title="Receive alerts when review activity needs attention."
      description="Admin notifications help your team respond to new reviews and low-rating submissions."
      audience="Merchants routing review alerts to support, marketing, or operations inboxes."
      steps={[
        { title: "Add recipient emails", body: "Open Settings, then Admin Notifications, and add the team emails that should receive alerts." },
        { title: "Configure negative review rules", body: "Choose a rating threshold for negative review alerts and optionally route them to a dedicated inbox." },
        { title: "Send a test review", body: "Submit a test review and confirm the correct notification emails are delivered." },
      ]}
      issues={[
        { title: "No email arrived", body: "Check recipient spelling, spam folders, and SMTP or notification configuration." },
        { title: "Too many alerts", body: "Raise the negative-review threshold or reduce recipient lists to the people who need them." },
      ]}
      relatedGuides={[
        { label: "Docs hub", href: PUBLIC_PATHS.docs },
        { label: "Widget setup guide", href: PUBLIC_PATHS.helpWidgets },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
