import React from "react";
import { toast } from "react-toastify";
import {
  FiCheckCircle,
  FiXCircle,
  FiAlertTriangle,
  FiInfo,
} from "react-icons/fi";

const ICONS = {
  success: <FiCheckCircle style={{ color: "var(--success-color)" }} />,
  error: <FiXCircle style={{ color: "var(--danger-color)" }} />,
  warning: <FiAlertTriangle style={{ color: "var(--warning-color)" }} />,
  info: <FiInfo style={{ color: "var(--primary-color)" }} />,
};

/**
 * ConfirmationToast
 * Rich toast content: icon + title + description, optionally with
 * an inline action button (e.g. "Undo").
 *
 * props:
 *  - type: "success" | "error" | "warning" | "info"
 *  - title: string
 *  - message: string (optional)
 *  - actionLabel: string (optional)
 *  - onAction: () => void (optional)
 */
const ConfirmationToast = ({ type = "info", title, message, actionLabel, onAction }) => {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "2px 2px" }}>
      <span style={{ fontSize: 20, flexShrink: 0, marginTop: 1 }}>{ICONS[type]}</span>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 13.5, color: "var(--text-color)" }}>
          {title}
        </div>
        {message && (
          <div style={{ fontSize: 12.5, color: "var(--text-muted)", marginTop: 2 }}>
            {message}
          </div>
        )}
        {actionLabel && onAction && (
          <button
            onClick={onAction}
            style={{
              marginTop: 8,
              fontSize: 12.5,
              fontWeight: 600,
              color: "var(--primary-color)",
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
            }}
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
};

/**
 * showConfirmationToast - helper to fire a ConfirmationToast via react-toastify
 * without importing/wiring ConfirmationToast manually everywhere.
 *
 * Usage: showConfirmationToast("success", "Saved", "Your settings were updated.")
 */
export const showConfirmationToast = (type, title, message, options = {}) => {
  toast(
    <ConfirmationToast
      type={type}
      title={title}
      message={message}
      actionLabel={options.actionLabel}
      onAction={options.onAction}
    />,
    {
      icon: false,
      autoClose: options.autoClose ?? 3200,
      closeOnClick: !options.actionLabel,
    }
  );
};

export default ConfirmationToast;
