import { SaveBar } from "@shopify/app-bridge-react";
import PropTypes from "prop-types";
import { useEffect, useRef } from "react";

export function FormSaveBar({ id, open, saving, onSave, onDiscard }) {
  const saveButtonRef = useRef(null);
  const discardButtonRef = useRef(null);

  // Set loading attribute imperatively — React doesn't reliably sync props on WC-slotted elements
  useEffect(() => {
    const btn = saveButtonRef.current;
    if (!btn) return;
    if (saving) {
      btn.setAttribute("loading", "");
    } else {
      btn.removeAttribute("loading");
    }
  }, [saving]);

  // Native listeners — more reliable than React onClick for buttons inside web components
  useEffect(() => {
    const saveBtn = saveButtonRef.current;
    const discardBtn = discardButtonRef.current;
    if (!saveBtn || !discardBtn) return;
    saveBtn.addEventListener("click", onSave);
    discardBtn.addEventListener("click", onDiscard);
    return () => {
      saveBtn.removeEventListener("click", onSave);
      discardBtn.removeEventListener("click", onDiscard);
    };
  }, [onSave, onDiscard]);

  return (
    <SaveBar id={id} open={open}>
      <button ref={saveButtonRef} variant="primary" />
      <button ref={discardButtonRef} />
    </SaveBar>
  );
}

FormSaveBar.propTypes = {
  id: PropTypes.string.isRequired,
  open: PropTypes.bool.isRequired,
  saving: PropTypes.bool.isRequired,
  onSave: PropTypes.func.isRequired,
  onDiscard: PropTypes.func.isRequired,
};
