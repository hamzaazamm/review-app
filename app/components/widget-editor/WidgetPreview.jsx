import { WidgetPreviewFrame } from "@/components/widget-editor/WidgetPreviewFrame";
import PropTypes from "prop-types";

export function WidgetPreview({ widget, styles, behavior, isLive, actionUrl, previewShowPopup, previewShowBoth, previewShowModal, onModalClose, onModalOpen }) {
  return (
    <WidgetPreviewFrame
      widget={widget}
      styles={styles}
      behavior={behavior}
      isLive={isLive}
      actionUrl={actionUrl}
      previewShowPopup={previewShowPopup}
      previewShowBoth={previewShowBoth}
      previewShowModal={previewShowModal}
      onModalClose={onModalClose}
      onModalOpen={onModalOpen}
    />
  );
}

WidgetPreview.propTypes = {
  widget: PropTypes.shape({
    handle: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
  styles: PropTypes.object.isRequired,
  behavior: PropTypes.object.isRequired,
  isLive: PropTypes.bool.isRequired,
  actionUrl: PropTypes.string.isRequired,
  previewShowPopup: PropTypes.bool,
  previewShowBoth: PropTypes.bool,
  previewShowModal: PropTypes.bool,
  onModalClose: PropTypes.func,
  onModalOpen: PropTypes.func,
};
