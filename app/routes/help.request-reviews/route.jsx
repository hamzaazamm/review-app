import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function HelpPage() {
  return (
    <HelpArticlePage
      eyebrow="Request Reviews"
      title="Ask verified buyers to review their products."
      description="Review requests send customers a direct link to submit verified-buyer feedback after purchase."
      audience="Merchants setting up post-purchase review collection workflows."
      steps={[
        { title: "Configure SMTP first", body: "Open Email Settings, add merchant SMTP credentials, and verify the connection before relying on automated sending." },
        { title: "Choose the email template", body: "Open Email Templates and save the selected active sample that should be used for initial request emails." },
        { title: "Choose timing and scope", body: "Open Request Scheduling to choose the order trigger, delay, reminder behavior, and whether requests are sent per order or per product." },
        { title: "Review request history", body: "Use Request Reviews to monitor queued, sent, opened, clicked, reviewed, failed, skipped, and expired requests." },
        { title: "Test the customer flow", body: "Send a sample email and confirm the review link opens the expected Write a Review form with verified-buyer tracking." },
      ]}
      issues={[
        { title: "Requests are not sending", body: "Check SMTP verification, selected template status, order trigger, product eligibility, and scheduling rules." },
        { title: "Customer link does not verify buyer", body: "Confirm the request token is from the generated review request email and has not expired." },
        { title: "Template save is blocked", body: "Disabled templates cannot be selected for live review request emails. Enable the template before saving it as selected." },
      ]}
      relatedGuides={[
        { label: "Docs hub", href: PUBLIC_PATHS.docs },
        { label: "Email templates guide", href: PUBLIC_PATHS.helpEmailTemplates },
        { label: "Write a Review guide", href: PUBLIC_PATHS.helpWriteReview },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
