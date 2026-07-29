import React from "react";

const FILTERS = [
  { key: "all", label: "All", dotClass: "all" },
  { key: "active", label: "Active", dotClass: "active-dot" },
  { key: "down", label: "Down", dotClass: "down" },
  { key: "monitoring", label: "Monitoring", dotClass: "monitoring" },
];

/**
 * StatusFilter
 * props:
 *  - value: "all" | "active" | "down" | "monitoring"
 *  - onChange: (value: string) => void
 */
const StatusFilter = ({ value, onChange }) => {
  return (
    <div className="status-filter">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          type="button"
          className={`status-filter-btn ${value === f.key ? "active" : ""}`}
          onClick={() => onChange(f.key)}
        >
          <span className={`status-filter-dot ${f.dotClass}`} />
          {f.label}
        </button>
      ))}
    </div>
  );
};

export default StatusFilter;
