import React from "react";

export const ConfirmDeleteModal = ({ show, onClose, onConfirm }) => {
  if (!show) {
    return null;
  }

  return (
    <div className="modal-backdrop-custom d-flex align-items-center justify-content-center">
      <div className="modal-content-custom bg-white p-4 rounded shadow-lg border-0 text-center animate-fade-in">
        <h4 className="mb-3 text-dark fw-bold">Are you sure?</h4>
        <p className="text-muted mb-4">If you delete this contact, it will be gone forever. This action cannot be undone.</p>
        <div className="d-flex justify-content-center gap-3">
          <button onClick={onClose} className="btn btn-secondary px-4 py-2 border-0">
            Cancel
          </button>
          <button onClick={onConfirm} className="btn btn-danger px-4 py-2 border-0">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
