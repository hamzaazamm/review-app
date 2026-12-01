import PropTypes from "prop-types";

StatusToggle.propTypes = {
    checked: PropTypes.bool.isRequired,
    loading: PropTypes.bool,
    disabled: PropTypes.bool,
    onChange: PropTypes.func.isRequired,
};

export default function StatusToggle({ checked, loading, disabled = false, onChange }) {
    return (
        <button
            role="switch"
            aria-checked={checked}
            aria-label={checked ? "Unpublish" : "Publish"}
            onClick={onChange}
            disabled={loading || disabled}
            style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                width: 40,
                height: 22,
                borderRadius: 11,
                border: "none",
                padding: 2,
                cursor: loading || disabled ? "not-allowed" : "pointer",
                background: checked
                    ? "var(--p-color-bg-fill-success)"
                    : "var(--p-color-bg-fill-disabled)",
                transition: "background 150ms",
                flexShrink: 0,
                opacity: disabled ? 0.5 : 1,
            }}
        >
            <span
                style={{
                    display: "block",
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    background: "#ffffff",
                    transform: checked ? "translateX(18px)" : "translateX(0)",
                    transition: "transform 150ms",
                    pointerEvents: "none",
                }}
            />
        </button>
    );
}
