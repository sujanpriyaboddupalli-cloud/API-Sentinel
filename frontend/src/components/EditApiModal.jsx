import React, { useState, useEffect } from "react";
import { FiX, FiEdit2, FiLoader, FiAlertCircle } from "react-icons/fi";
import "../styles/modal.css";
import "../styles/form.css";

const METHODS = ["GET", "POST", "PUT", "DELETE", "PATCH"];

/**
 * EditApiModal
 * props:
 *  - isOpen: boolean
 *  - api: object | null  (the endpoint being edited)
 *  - onClose: () => void
 *  - onSubmit: (id, payload: { name, url, method }) => Promise<void> | void
 *  - submitting: boolean
 */
const EditApiModal = ({ isOpen, api, onClose, onSubmit, submitting }) => {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [method, setMethod] = useState("GET");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (api) {
      setName(api.name || "");
      setUrl(api.url || api.path || "");
      setMethod((api.method || "GET").toUpperCase());
      setErrors({});
    }
  }, [api]);

  if (!isOpen || !api) return null;

  const handleClose = () => {
    setErrors({});
    onClose();
  };

  const validate = () => {
    const nextErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Endpoint name is required";
    }
    if (!url.trim()) {
      nextErrors.url = "Endpoint URL is required";
    } else if (!/^https?:\/\//i.test(url.trim()) && !url.trim().startsWith("/")) {
      nextErrors.url = "URL must start with http(s):// or /";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const id = api.id ?? api._id;
    await onSubmit(id, {
      name: name.trim(),
      url: url.trim(),
      method,
    });
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-title">
            <div className="modal-header-icon">
              <FiEdit2 />
            </div>
            <div>
              <h3>Edit API</h3>
              <p>Update endpoint details</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={handleClose} aria-label="Close">
            <FiX />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label" htmlFor="edit-api-name">
                Endpoint Name<span className="required">*</span>
              </label>
              <input
                id="edit-api-name"
                type="text"
                className={`form-input ${errors.name ? "has-error" : ""}`}
                placeholder="e.g. User Auth Service"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && (
                <div className="form-error-text">
                  <FiAlertCircle /> {errors.name}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="edit-api-url">
                Endpoint URL<span className="required">*</span>
              </label>
              <input
                id="edit-api-url"
                type="text"
                className={`form-input ${errors.url ? "has-error" : ""}`}
                placeholder="https://api.example.com/v1/users"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              {errors.url && (
                <div className="form-error-text">
                  <FiAlertCircle /> {errors.url}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="edit-api-method">
                HTTP Method
              </label>
              <select
                id="edit-api-method"
                className="form-select"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
              >
                {METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="modal-btn secondary"
              onClick={handleClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button type="submit" className="modal-btn primary" disabled={submitting}>
              {submitting ? (
                <>
                  <FiLoader className="spin" /> Saving...
                </>
              ) : (
                <>
                  <FiEdit2 /> Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditApiModal;
