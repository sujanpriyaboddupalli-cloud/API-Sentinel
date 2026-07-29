import React from "react";
import { FiX, FiTrash2, FiLoader, FiAlertTriangle } from "react-icons/fi";
import "../styles/modal.css";

/**
 * DeleteConfirmationModal
 * props:
 *  - isOpen: boolean
 *  - api: object | null
 *  - onClose: () => void
 *  - onConfirm: (id) => Promise<void> | void
 *  - submitting: boolean
 */
const DeleteConfirmationModal = ({ isOpen, api, onClose, onConfirm, submitting }) => {
  if (!isOpen || !api) return null;

  const handleConfirm = async () => {
    const id = api.id ?? api._id;
    await onConfirm(id);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-title">
            <div className="modal-header-icon danger">
              <FiAlertTriangle />
            </div>
            <div>
              <h3>Delete Endpoint</h3>
              <p>This action cannot be undone</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close">
            <FiX />
          </button>
        </div>

        <div className="modal-body">
          <p className="delete-confirm-text">
            Are you sure you want to permanently delete{" "}
            <strong>{api.name || "this endpoint"}</strong> from monitoring? All
            associated check history will be lost.
          </p>
          <div className="delete-target-box">
            <strong>{api.name}</strong>
            <span>{api.url || api.path}</span>
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="modal-btn secondary"
            onClick={onClose}
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="modal-btn danger"
            onClick={handleConfirm}
            disabled={submitting}
          >
            {submitting ? (
              <>
                <FiLoader className="spin" /> Deleting...
              </>
            ) : (
              <>
                <FiTrash2 /> Delete Endpoint
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
