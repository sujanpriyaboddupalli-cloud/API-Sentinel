import React, { useState, useEffect, useMemo } from "react";
import {
  FiRefreshCw,
  FiEdit2,
  FiTrash2,
  FiChevronUp,
  FiChevronDown,
  FiInbox,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import "../styles/table.css";

const ROWS_PER_PAGE = 5;

const getStatusMeta = (status) => {
  const normalized = (status || "").toString().toLowerCase();
  if (normalized === "active" || normalized === "up") {
    return { className: "active-status", label: "Active" };
  }
  if (normalized === "down" || normalized === "failed" || normalized === "error") {
    return { className: "down-status", label: "Down" };
  }
  if (normalized === "monitoring" || normalized === "pending") {
    return { className: "monitoring-status", label: "Monitoring" };
  }
  return { className: "unknown-status", label: status || "Unknown" };
};

const getMethodClass = (method) => {
  const m = (method || "get").toLowerCase();
  return ["get", "post", "put", "delete", "patch"].includes(m) ? m : "get";
};

/**
 * ApiTable
 * props:
 *  - apis: array (already filtered + sorted by parent)
 *  - loading: boolean
 *  - sortField: "name" | "responseTime" | null
 *  - sortDirection: "asc" | "desc"
 *  - onSortChange: (field) => void
 *  - onCheck: (api) => void
 *  - checkingId: id currently being checked, or null
 *  - onEdit: (api) => void
 *  - onDelete: (api) => void
 *  - hasActiveFilters: boolean (search/filter applied, for empty state copy)
 */
const ApiTable = ({
  apis,
  loading,
  sortField,
  sortDirection,
  onSortChange,
  onCheck,
  checkingId,
  onEdit,
  onDelete,
  hasActiveFilters,
}) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(apis.length / ROWS_PER_PAGE));

  useEffect(() => {
    setPage(1);
  }, [apis]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [totalPages, page]);

  const paginated = useMemo(() => {
    const start = (page - 1) * ROWS_PER_PAGE;
    return apis.slice(start, start + ROWS_PER_PAGE);
  }, [apis, page]);

  const renderSortIcon = (field) => {
    if (sortField !== field) return null;
    return sortDirection === "asc" ? <FiChevronUp className="sort-icon" /> : <FiChevronDown className="sort-icon" />;
  };

  if (loading) {
    return (
      <div className="table-panel">
        <div className="table-loading">
          <div className="spinner" />
          <span>Loading endpoints...</span>
        </div>
      </div>
    );
  }

  if (apis.length === 0) {
    return (
      <div className="table-panel">
        <div className="table-empty-state">
          <FiInbox />
          <p>No endpoints found</p>
          <span>
            {hasActiveFilters
              ? "Try adjusting your search or filters."
              : "Add your first API endpoint to start monitoring."}
          </span>
        </div>
      </div>
    );
  }

  const startIdx = (page - 1) * ROWS_PER_PAGE + 1;
  const endIdx = Math.min(page * ROWS_PER_PAGE, apis.length);

  return (
    <div className="table-panel">
      <div className="table-scroll">
        <table className="api-table">
          <thead>
            <tr>
              <th className="sortable" onClick={() => onSortChange("name")}>
                <span className="th-inner">Endpoint {renderSortIcon("name")}</span>
              </th>
              <th>Method</th>
              <th>Status</th>
              <th className="sortable" onClick={() => onSortChange("responseTime")}>
                <span className="th-inner">Response Time {renderSortIcon("responseTime")}</span>
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((api) => {
              const id = api.id ?? api._id;
              const status = getStatusMeta(api.status);
              const method = getMethodClass(api.method);
              const isChecking = checkingId === id;
              const responseTime =
                api.responseTime ?? api.response_time ?? api.latency;

              return (
                <tr key={id}>
                  <td>
                    <div className="api-name-cell">
                      <strong>{api.name || "Unnamed endpoint"}</strong>
                      <small>{api.url || api.path}</small>
                    </div>
                  </td>
                  <td>
                    <span className={`method-badge ${method}`}>
                      {(api.method || "GET").toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${status.className}`}>
                      <span className="dot" />
                      {status.label}
                    </span>
                  </td>
                  <td className="response-time-cell">
                    {responseTime !== undefined && responseTime !== null
                      ? `${responseTime}ms`
                      : "—"}
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className={`action-btn check-btn ${isChecking ? "checking" : ""}`}
                        onClick={() => onCheck(api)}
                        disabled={isChecking}
                        title="Check API"
                        aria-label="Check API"
                      >
                        <FiRefreshCw />
                      </button>
                      <button
                        className="action-btn edit-btn"
                        onClick={() => onEdit(api)}
                        title="Edit API"
                        aria-label="Edit API"
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        className="action-btn delete-btn"
                        onClick={() => onDelete(api)}
                        title="Delete API"
                        aria-label="Delete API"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="pagination-bar">
        <span className="pagination-info">
          Showing {startIdx}–{endIdx} of {apis.length} endpoints
        </span>
        <div className="pagination-controls">
          <button
            className="pagination-btn"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            aria-label="Previous page"
          >
            <FiChevronLeft />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={`pagination-btn ${page === p ? "active" : ""}`}
              onClick={() => setPage(p)}
            >
              {p}
            </button>
          ))}
          <button
            className="pagination-btn"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            aria-label="Next page"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApiTable;
