import PropTypes from "prop-types";

export default function AccentCard({ accentColor, children }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        borderRadius: "var(--p-border-radius-300)",
        overflow: "hidden",
        background: "var(--p-color-bg-surface)",
        border: "1px solid var(--p-color-border)",
      }}
    >
      <div
        style={{
          width: "4px",
          flexShrink: 0,
          alignSelf: "stretch",
          background: accentColor,
        }}
      />
      <div
        style={{
          flex: 1,
          padding: "var(--p-space-500)",
          paddingLeft: "var(--p-space-400)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

AccentCard.propTypes = {
  accentColor: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};
