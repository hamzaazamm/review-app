import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function HelpPage() {
  return (
    <HelpArticlePage
      eyebrow="Email Templates"
      title="Customize review request email content."
      description="Email templates control the selected review request sample, preview content, CTA, branding, and helper text used in review request emails."
      audience="Merchants who want review request emails to match their brand voice."
      steps={[
        { title: "Choose a sample", body: "Open Email Templates and choose one of the review request samples. The saved selected sample is used for initial review request emails." },
        { title: "Customize copy and branding", body: "Update review type, trigger style, headline, message copy, CTA text, logo, brand color, accent color, star color, and product detail visibility." },
        { title: "Preview before saving", body: "Use desktop or mobile preview to confirm the current unsaved template state before saving." },
        { title: "Send a sample email", body: "Send a sample to verify the same current preview content and branding in a real inbox." },
        { title: "Save the active template", body: "Save the template to make it the selected review request email. Disabled templates cannot be selected for live request emails." },
      ]}
      issues={[
        { title: "Variables show as text", body: "Check that variable names use the supported double-brace format shown in the editor." },
        { title: "Template cannot be saved", body: "A disabled template cannot be used for review request emails. Enable the template before saving it as selected." },
        { title: "Sample email looks different from preview", body: "Save or resend the sample after changing logo, brand color, CTA text, or template styling." },
        { title: "Email design looks off", body: "Simplify custom HTML and test with your target email clients." },
      ]}
      relatedGuides={[
        { label: "Docs hub", href: PUBLIC_PATHS.docs },
        { label: "Widget setup guide", href: PUBLIC_PATHS.helpWidgets },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
