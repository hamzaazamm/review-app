import { HelpArticlePage } from "@/components/public/HelpArticlePage";
import { PUBLIC_PATHS } from "@/utils/constants/paths";

export default function HelpPage() {
  return (
    <HelpArticlePage
      eyebrow="Import Reviews"
      title="Bring existing reviews into Spark Reviews."
      description="Import Reviews helps migrate review data from CSV files or supported review platforms."
      audience="Merchants moving from another review app or importing a historical review archive."
      steps={[
        { title: "Choose import source", body: "Select CSV import or a supported app import flow from Import Reviews settings." },
        { title: "Map review fields", body: "Match columns such as product, rating, name, title, body, date, media, and reply fields." },
        { title: "Review skipped rows", body: "After import, check skipped rows and fix missing product identifiers or invalid ratings." },
      ]}
      issues={[
        { title: "Rows are skipped", body: "Check required fields, product handle or ID matching, and valid rating values." },
        { title: "Imported media is missing", body: "Confirm imported media URLs are publicly reachable and formatted as supported image URLs." },
      ]}
      relatedGuides={[
        { label: "Docs hub", href: PUBLIC_PATHS.docs },
        { label: "Widget setup guide", href: PUBLIC_PATHS.helpWidgets },
        { label: "Contact support", href: PUBLIC_PATHS.contact },
      ]}
    />
  );
}
