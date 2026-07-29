import React from "react";
import { FiInbox, FiPlusCircle } from "react-icons/fi";
import "../styles/charts.css";

/**
 * EmptyState
 * props:
 *  - title: string (optional)
 *  - message: string (optional)
 *  - compact: boolean - smaller version used inside chart panels (optional)
 *  - actionLabel: string (optional) - if provided with onAction, renders a CTA button
 *  - onAction: () => void (optional)
 */
const EmptyState = ({ title, message, compact, actionLabel, onAction }) => {
  if (compact) {
    return (
      <div className="chart-empty">
        <FiInbox />
        <span>{message || "No data available yet"}</span>
      </div>
    );
  }

  return (
    <div className="dashboard-empty-state" style={{ padding: "60px 20px" }}>
      <svg
        width="120"
        height="90"
        viewBox="0 0 160 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ marginBottom: 18 }}
      >
        <rect x="20" y="20" width="120" height="80" rx="12" fill="var(--card-color)" stroke="var(--border-color)" strokeWidth="2" />
        <rect x="34" y="38" width="70" height="8" rx="4" fill="var(--border-color)" />
        <rect x="34" y="54" width="92" height="8" rx="4" fill="var(--border-color)" />
        <rect x="34" y="70" width="50" height="8" rx="4" fill="var(--border-color)" />
        <circle cx="120" cy="30" r="14" fill="var(--primary-color)" opacity="0.15" />
        <path
          d="M114 30l4 4 8-8"
          stroke="var(--primary-color)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>
        {title || "No APIs found"}
      </p>
      <span style={{ maxWidth: 320, textAlign: "center" }}>
        {message ||
          "Once you add and monitor endpoints, analytics will appear here."}
      </span>
      {actionLabel && onAction && (
        <button
          className="add-api-btn"
          style={{ marginTop: 20 }}
          onClick={onAction}
        >
          <FiPlusCircle /> {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
