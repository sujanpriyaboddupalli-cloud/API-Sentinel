import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import {
  FiServer,
  FiActivity,
  FiAlertTriangle,
  FiClock,
  FiRefreshCw,
  FiAlertCircle,
  FiInbox,
} from "react-icons/fi";
import StatCard from "../components/StatCard";
import "../styles/dashboard.css";

const BASE_URL = import.meta.env.VITE_API_URL;

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [endpoints, setEndpoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [statsRes, apiRes] = await Promise.all([
        axios.get(`${BASE_URL}/dashboard/stats`),
        axios.get(`${BASE_URL}/api`),
      ]);

      setStats(statsRes.data || {});

      const apiData = apiRes.data;
      const list = Array.isArray(apiData)
        ? apiData
        : Array.isArray(apiData?.endpoints)
        ? apiData.endpoints
        : Array.isArray(apiData?.data)
        ? apiData.data
        : [];
      setEndpoints(list);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Unable to reach the backend server. Please make sure it is running on port 5000."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const totalEndpoints =
    stats?.totalEndpoints ?? stats?.total ?? endpoints.length ?? 0;
  const activeEndpoints =
    stats?.activeEndpoints ?? stats?.active ?? endpoints.length ?? 0;
  const failedChecks = stats?.failedChecks ?? stats?.failed ?? 0;
  const avgResponseTime =
    stats?.avgResponseTime ?? stats?.averageResponseTime ?? "—";

  const statCards = [
    {
      icon: <FiServer />,
      label: "Total Endpoints",
      value: totalEndpoints,
      color: "#3b82f6",
    },
    {
      icon: <FiActivity />,
      label: "Active Monitors",
      value: activeEndpoints,
      color: "#22c55e",
    },
    {
      icon: <FiAlertTriangle />,
      label: "Failed Checks",
      value: failedChecks,
      color: "#ef4444",
    },
    {
      icon: <FiClock />,
      label: "Avg Response Time",
      value:
        typeof avgResponseTime === "number"
          ? `${avgResponseTime}ms`
          : avgResponseTime,
      color: "#f59e0b",
    },
  ];

  return (
    <div className="page-content">
      <div className="dashboard-header">
        <div>
          <h2>Overview</h2>
          <p>Snapshot of your API infrastructure health</p>
        </div>
        <button
          className={`dashboard-refresh-btn ${loading ? "loading" : ""}`}
          onClick={fetchData}
          disabled={loading}
        >
          <FiRefreshCw />
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {error && (
        <div className="dashboard-error">
          <FiAlertCircle />
          {error}
        </div>
      )}

      <div className="stats-grid">
        {statCards.map((card) => (
          <StatCard
            key={card.label}
            icon={card.icon}
            label={card.label}
            value={card.value}
            color={card.color}
            loading={loading && !stats}
          />
        ))}
      </div>

      <div className="dashboard-panel">
        <div className="dashboard-panel-header">
          <h3>Monitored Endpoints</h3>
          <span>{endpoints.length} total</span>
        </div>

        {endpoints.length > 0 ? (
          <div className="endpoint-list">
            {endpoints.map((ep, idx) => (
              <div className="endpoint-row" key={ep.id ?? ep._id ?? idx}>
                <div className="endpoint-row-left">
                  <span className="endpoint-method">
                    {ep.method || "GET"}
                  </span>
                  <span className="endpoint-path">
                    {ep.path || ep.url || ep.name || "Unnamed endpoint"}
                  </span>
                </div>
                <span className="endpoint-status-dot" />
              </div>
            ))}
          </div>
        ) : (
          !loading && (
            <div className="dashboard-empty-state">
              <FiInbox />
              <p>No endpoints found. Data will appear once available.</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Dashboard;
