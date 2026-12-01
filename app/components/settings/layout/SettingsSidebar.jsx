import { SETTINGS_NAV_GROUPS, SETTINGS_NAV_ITEMS } from "@/utils/constants/settings";
import { Icon, Text } from "@shopify/polaris";
import { SearchIcon, SettingsIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import { useCallback, useState } from "react";

const GROUP_COLORS = [
  { icon: "#4f46e5", iconBg: "#eef2ff", activeBg: "#eef2ff", activeText: "#3730a3" },  // indigo — Review Collection
  { icon: "#7c3aed", iconBg: "#f5f3ff", activeBg: "#f5f3ff", activeText: "#5b21b6" },  // violet — Review Display
  { icon: "#059669", iconBg: "#ecfdf5", activeBg: "#ecfdf5", activeText: "#065f46" },  // emerald — Discount & Rewards
  { icon: "#64748b", iconBg: "#f1f5f9", activeBg: "#f1f5f9", activeText: "#334155" },  // slate — General
];

const GROUP_COLOR_MAP = {};
SETTINGS_NAV_GROUPS.forEach((group, i) => {
  group.items.forEach((item) => {
    GROUP_COLOR_MAP[item.path] = GROUP_COLORS[i % GROUP_COLORS.length];
  });
});

export default function SettingsSidebar({ currentPath, onNavigate }) {
  const [search, setSearch] = useState("");
  const [hoveredPath, setHoveredPath] = useState(null);
  const query = search.trim().toLowerCase();
  const filteredItems = query
    ? SETTINGS_NAV_ITEMS.filter((item) => item.label.toLowerCase().includes(query))
    : null;

  const isActive = useCallback((item) => {
    const paths = item.activePaths ?? [item.path];
    return paths.some((path) => currentPath.startsWith(path));
  }, [currentPath]);

  const handleSearch = useCallback((event) => setSearch(event.target.value), []);

  const renderItem = (item) => {
    const active = isActive(item);
    const hovered = hoveredPath === item.path && !active;
    const colors = GROUP_COLOR_MAP[item.path] || GROUP_COLORS[3];

    return (
      <div
        key={item.path}
        role="button"
        tabIndex={0}
        onClick={() => onNavigate(item.path)}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onNavigate(item.path); }}
        onMouseEnter={() => setHoveredPath(item.path)}
        onMouseLeave={() => setHoveredPath(null)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "5px 10px",
          borderRadius: 8,
          cursor: "pointer",
          backgroundColor: active
            ? colors.activeBg
            : hovered
              ? "var(--p-color-bg-surface-hover)"
              : "transparent",
          transition: "background-color 0.12s ease",
          userSelect: "none",
        }}
      >
        <span style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 26,
          height: 26,
          borderRadius: 6,
          backgroundColor: active ? colors.iconBg : "var(--p-color-bg-surface-secondary)",
          flexShrink: 0,
          transition: "background-color 0.12s ease",
        }}>
          <span style={{ color: colors.icon, opacity: active ? 1 : 0.65 }}>
            <Icon source={item.icon} />
          </span>
        </span>
        <span style={{
          fontSize: 13.5,
          fontWeight: active ? 600 : 400,
          color: active ? colors.activeText : "var(--p-color-text)",
          lineHeight: 1.4,
          transition: "color 0.12s ease, font-weight 0.12s ease",
        }}>
          {item.label}
        </span>
        {active && (
          <span style={{
            marginLeft: "auto",
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: colors.icon,
            flexShrink: 0,
          }} />
        )}
      </div>
    );
  };

  const renderGroupedItems = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {SETTINGS_NAV_GROUPS.map((group, index) => (
        <div key={group.label}>
          {index > 0 && (
            <div style={{ height: 1, backgroundColor: "var(--p-color-border-subdued)", margin: "6px 4px" }} />
          )}
          <div style={{
            padding: "4px 10px 2px",
            fontSize: 10.5,
            fontWeight: 700,
            letterSpacing: "0.07em",
            textTransform: "uppercase",
            color: "var(--p-color-text-disabled)",
          }}>
            {group.label}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {group.items.map(renderItem)}
          </div>
        </div>
      ))}
    </div>
  );

  const renderSearchResults = () =>
    filteredItems.length > 0 ? (
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {filteredItems.map(renderItem)}
      </div>
    ) : (
        <div style={{ padding: "12px 10px" }}>
          <Text variant="bodySm" tone="subdued">No results for &quot;{search}&quot;</Text>
        </div>
    );

  return (
    <div style={{
      width: 260,
      flexShrink: 0,
      borderRight: "1px solid var(--p-color-border)",
      display: "flex",
      flexDirection: "column",
      position: "sticky",
      top: 0,
      height: "100vh",
      overflowY: "auto",
      backgroundColor: "var(--p-color-bg-surface)",
    }}>

      {/* Header */}
      <div style={{
        padding: "16px 16px",
        borderBottom: "1px solid var(--p-color-border-subdued)",
        background: "linear-gradient(135deg, #faf5ff 0%, #f0f9ff 100%)",
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 8,
            background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
            boxShadow: "0 2px 8px rgba(79,70,229,0.3)",
          }}>
            <span style={{ color: "#fff" }}><Icon source={SettingsIcon} /></span>
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--p-color-text)", lineHeight: 1.2 }}>Settings</div>
            <div style={{ fontSize: 11, color: "var(--p-color-text-subdued)", marginTop: 1 }}>Manage your app</div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div style={{ padding: "10px 12px 4px", flexShrink: 0 }}>
        <div style={{ position: "relative" }}>
          <div style={{
            position: "absolute", left: 10, top: "50%",
            transform: "translateY(-50%)",
            pointerEvents: "none", display: "flex", opacity: 0.45,
          }}>
            <Icon source={SearchIcon} />
          </div>
          <input
            type="text"
            placeholder="Search settings..."
            value={search}
            onChange={handleSearch}
            onFocus={(e) => {
              e.target.style.borderColor = "#7c3aed";
              e.target.style.boxShadow = "0 0 0 2px #ede9fe";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "var(--p-color-border)";
              e.target.style.boxShadow = "none";
            }}
            style={{
              width: "100%",
              padding: "7px 10px 7px 34px",
              border: "1.5px solid var(--p-color-border)",
              borderRadius: 8,
              fontSize: 13,
              backgroundColor: "var(--p-color-bg-surface-secondary)",
              color: "var(--p-color-text)",
              outline: "none",
              boxSizing: "border-box",
              transition: "border-color 0.15s ease, box-shadow 0.15s ease",
            }}
          />
        </div>
      </div>

      {/* Nav */}
      <div style={{ flex: 1, padding: "8px 8px", overflowY: "auto" }}>
        {filteredItems ? renderSearchResults() : renderGroupedItems()}
      </div>

    </div>
  );
}

SettingsSidebar.propTypes = {
  currentPath: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
};
