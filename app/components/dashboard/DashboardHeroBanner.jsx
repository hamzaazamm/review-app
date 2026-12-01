import { Badge, Card, Icon } from "@shopify/polaris";
import { MagicIcon, StarFilledIcon } from "@shopify/polaris-icons";
import {
  DASHBOARD_HERO_BADGE_ROW_STYLE,
  DASHBOARD_HERO_CONTENT_STYLE,
  DASHBOARD_HERO_COPY_STYLE,
  DASHBOARD_HERO_EYEBROW_STYLE,
  DASHBOARD_HERO_HEADING_STYLE,
  DASHBOARD_HERO_ICON_STYLE,
  DASHBOARD_HERO_PANEL_STYLE,
  DASHBOARD_HERO_SIDE_CARD_STYLE,
  DASHBOARD_HERO_SIDE_TEXT_STYLE,
  DASHBOARD_HERO_SIDE_TITLE_STYLE,
  DASHBOARD_HERO_TEXT_STYLE,
  DASHBOARD_HERO_TOP_LINE_STYLE,
} from "./DashboardHeroBanner.styles";

export default function DashboardHeroBanner() {
  return (
    <Card padding="0">
      <div style={DASHBOARD_HERO_PANEL_STYLE}>
        <div style={DASHBOARD_HERO_TOP_LINE_STYLE} aria-hidden="true" />
        <div style={DASHBOARD_HERO_CONTENT_STYLE}>
          <div style={DASHBOARD_HERO_COPY_STYLE}>
            <div style={DASHBOARD_HERO_EYEBROW_STYLE}>
              <span style={DASHBOARD_HERO_ICON_STYLE}>
                <Icon source={MagicIcon} tone="inherit" />
              </span>
              Spark Reviews App
            </div>
            <h2 style={DASHBOARD_HERO_HEADING_STYLE}>Review dashboard is ready.</h2>
            <p style={DASHBOARD_HERO_TEXT_STYLE}>
              Monitor reviews, request emails, widgets, and moderation from one simple workspace.
            </p>
            <div style={DASHBOARD_HERO_BADGE_ROW_STYLE}>
              <Badge tone="magic">Review engine</Badge>
              <Badge tone="success">Storefront ready</Badge>
            </div>
          </div>

          <div style={DASHBOARD_HERO_SIDE_CARD_STYLE} aria-hidden="true">
            <Icon source={StarFilledIcon} tone="inherit" />
            <div>
              <div style={DASHBOARD_HERO_SIDE_TITLE_STYLE}>4.9 avg</div>
              <div style={DASHBOARD_HERO_SIDE_TEXT_STYLE}>Verified buyer trust</div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
