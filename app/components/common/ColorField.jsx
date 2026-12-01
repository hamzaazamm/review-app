import { TextField } from "@shopify/polaris";
import { useCallback } from "react";
import PropTypes from "prop-types";

const isValidHex = (v) => /^#[0-9a-fA-F]{6}$/.test(v);

export function ColorField({ label, value, onChange, disabled, helpText }) {
  const handleColorInput = useCallback(
    (e) => onChange(e.target.value),
    [onChange]
  );

  const handleTextChange = useCallback(
    (val) => {
      const normalized = val.startsWith("#") ? val : `#${val}`;
      onChange(normalized);
    },
    [onChange]
  );

  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: "8px" }}>
      <input
        type="color"
        value={isValidHex(value) ? value : "#000000"}
        onChange={handleColorInput}
        disabled={disabled}
        style={{
          width: 40,
          height: 36,
          padding: "2px 3px",
          border: "1px solid #e1e3e5",
          borderRadius: 6,
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.5 : 1,
          flexShrink: 0,
          background: "none",
        }}
      />
      <div style={{ flex: 1 }}>
        <TextField
          label={label}
          value={value}
          onChange={handleTextChange}
          disabled={disabled}
          helpText={helpText}
          autoComplete="off"
          maxLength={7}
        />
      </div>
    </div>
  );
}

ColorField.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
  helpText: PropTypes.string,
};
