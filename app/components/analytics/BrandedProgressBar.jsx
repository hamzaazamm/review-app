import PropTypes from "prop-types";

const BRANDED_PROGRESS_TRACK_STYLE = {
  height: "8px",
  width: "100%",
  overflow: "hidden",
  borderRadius: "999px",
  background: "color-mix(in srgb, var(--spark-analytics-progress-color) 16%, transparent)",
};

const BRANDED_PROGRESS_FILL_STYLE = {
  height: "100%",
  borderRadius: "inherit",
  background: "var(--spark-analytics-progress-color)",
  transition: "width 200ms ease",
};

export default function BrandedProgressBar({ progress, color, label }) {
  const normalizedProgress = Math.max(0, Math.min(100, Math.round(progress)));
  const visibleProgress = normalizedProgress > 0 ? Math.max(normalizedProgress, 2) : 0;

  return (
    <div
      aria-label={label}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={normalizedProgress}
      role="progressbar"
      style={{
        ...BRANDED_PROGRESS_TRACK_STYLE,
        "--spark-analytics-progress-color": color,
      }}
    >
      <div
        style={{
          ...BRANDED_PROGRESS_FILL_STYLE,
          width: `${visibleProgress}%`,
        }}
      />
    </div>
  );
}

BrandedProgressBar.propTypes = {
  progress: PropTypes.number.isRequired,
  color: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
};
