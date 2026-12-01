import { DASHBOARD_KPI_CARDS } from "@/utils/constants/dashboard";
import { InlineGrid } from "@shopify/polaris";
import PropTypes from "prop-types";
import DashboardKpiCard from "./DashboardKpiCard";

export default function DashboardStatsGrid({ kpi, recentActivity }) {
  const weekTrend = recentActivity?.showTrend
    ? { delta: recentActivity.delta, label: "this week" }
    : null;

  return (
    <InlineGrid columns={{ xs: 1, sm: 2, md: 3, lg: 6 }} gap="400">
      {DASHBOARD_KPI_CARDS.map(({ key, label, suffix, toneBase }) => {
        const value = kpi[key] ?? 0;
        const tone = key === "pending" && value === 0 ? "base" : toneBase;
        const trend = key === "total" ? weekTrend : null;

        return (
          <DashboardKpiCard
            key={key}
            label={label}
            value={value}
            suffix={suffix}
            tone={tone}
            trend={trend}
          />
        );
      })}
    </InlineGrid>
  );
}

DashboardStatsGrid.propTypes = {
  kpi: PropTypes.shape({
    total: PropTypes.number,
    published: PropTypes.number,
    pending: PropTypes.number,
    averageRating: PropTypes.number,
    responseRate: PropTypes.number,
    verifiedPct: PropTypes.number,
  }).isRequired,
  recentActivity: PropTypes.shape({
    delta: PropTypes.number,
    showTrend: PropTypes.bool,
  }),
};
