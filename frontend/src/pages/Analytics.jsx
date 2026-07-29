import React, { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FiRefreshCw,
  FiAlertCircle,
  FiServer,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiZap,
  FiTrendingDown,
  FiActivity,
} from "react-icons/fi";

import ResponseChart from "../components/ResponseChart";
import StatusPieChart from "../components/StatusPieChart";
import ResponseBarChart from "../components/ResponseBarChart";
import EmptyState from "../components/EmptyState";
import { SkeletonCard, SkeletonChart, SkeletonRows } from "../components/LoadingSpinner";

import "../styles/analytics.css";
import "../styles/charts.css";
import "../styles/loading.css";

const BASE_URL = import.meta.env.VITE_API_URL;

const getResponseTime = (api) =>
  Number(api.responseTime ?? api.response_time ?? api.latency ?? 0) || 0;

const getStatusLabel = (api) => {
  const s = (api.status || "").toString().toLowerCase();
  if (s === "active" || s === "up") return "Active";
  if (s === "down" || s === "failed" || s === "error") return "Down";
  if (s === "monitoring" || s === "pending") return "Monitoring";
  return "Unknown";
};

const timeAgo = (dateStr) => {
  if (!dateStr) return "—";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return "—";
  const diffMs = Date.now() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay}d ago`;
};

const Analytics = () => {
  const [apis, setApis] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const normalizeList = (data) => {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.endpoints)) return data.endpoints;
    return [];
  };

  const fetchData = useCallback(async (isRefresh = false) => {
    isRefresh ? setRefreshing(true) : setLoading(true);
    setError("");
    try {
      const [statsRes, apiRes] = await Promise.all([
        axios.get(`${BASE_URL}/dashboard/stats`),
        axios.get(`${BASE_URL}/api`),
      ]);
      setStats(statsRes.data || {});
      setApis(normalizeList(apiRes.data));
      if (isRefresh) toast.success("Analytics refreshed");
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        "Unable to reach the backend server. Please make sure it is running on port 5000.";
      setError(msg);
      if (isRefresh) toast.error(msg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ---------- Derived analytics ----------

  const derived = useMemo(() => {
    const total = apis.length;
    const activeApis = apis.filter((a) => getStatusLabel(a) === "Active");
    const downApis = apis.filter((a) => getStatusLabel(a) === "Down");
    const monitoringApis = apis.filter((a) => getStatusLabel(a) === "Monitoring");
    const unknownApis = apis.filter((a) => getStatusLabel(a) === "Unknown");

    const withResponseTime = apis.filter(
      (a) => a.responseTime !== undefined || a.response_time !== undefined || a.latency !== undefined
    );

    const avgResponseTime =
      withResponseTime.length > 0
        ? Math.round(
            withResponseTime.reduce((sum, a) => sum + getResponseTime(a), 0) /
              withResponseTime.length
          )
        : 0;

    const sortedByResponseTime = [...withResponseTime].sort(
      (a, b) => getResponseTime(a) - getResponseTime(b)
    );

    const fastest = sortedByResponseTime[0] || null;
    const slowest = sortedByResponseTime[sortedByResponseTime.length - 1] || null;

    const lineChartData = apis.map((a) => ({
      name: a.name || "Unnamed",
      responseTime: getResponseTime(a),
    }));

    const barChartData = [...apis]
      .sort((a, b) => getResponseTime(b) - getResponseTime(a))
      .slice(0, 8)
      .map((a) => ({
        name: a.name || "Unnamed",
        responseTime: getResponseTime(a),
      }));

    const pieChartData = [
      { name: "Active", value: activeApis.length },
      { name: "Down", value: downApis.length },
      { name: "Monitoring", value: monitoringApis.length },
      { name: "Unknown", value: unknownApis.length },
    ];

    const recentActivity = [...apis]
      .sort((a, b) => {
        const aTime = new Date(a.lastChecked || a.updatedAt || a.checkedAt || 0).getTime();
        const bTime = new Date(b.lastChecked || b.updatedAt || b.checkedAt || 0).getTime();
        return bTime - aTime;
      })
      .slice(0, 6);

    return {
      total,
      activeApis,
      downApis,
      avgResponseTime,
      fastest,
      slowest,
      lineChartData,
      barChartData,
      pieChartData,
      recentActivity,
    };
  }, [apis]);

  const hasApis = derived.total > 0;

  const summaryCards = [
    {
      icon: <FiServer />,
      label: "Total APIs",
      value: stats?.totalEndpoints ?? stats?.total ?? derived.total,
      color: "#3b82f6",
    },
    {
      icon: <FiCheckCircle />,
      label: "Active APIs",
      value: derived.activeApis.length,
      color: "#22c55e",
    },
    {
      icon: <FiXCircle />,
      label: "Down APIs",
      value: derived.downApis.length,
      color: "#ef4444",
    },
    {
      icon: <FiClock />,
      label: "Avg Response Time",
      value: `${derived.avgResponseTime}ms`,
      color: "#f59e0b",
    },
  ];

  return (
    <div className="page-content analytics-fade">
      <div className="analytics-header">
        <div>
          <h2>Analytics</h2>
          <p>Deep insights into your API performance and reliability</p>
        </div>
        <button
          className="analytics-refresh-btn"
          onClick={() => fetchData(true)}
          disabled={refreshing || loading}
        >
          <FiRefreshCw className={refreshing ? "spin" : ""} />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {error && (
        <div className="analytics-error">
          <FiAlertCircle />
          {error}
        </div>
      )}

      {loading ? (
        <>
          <div className="summary-grid">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
          <div className="charts-grid">
            <SkeletonChart />
            <SkeletonChart />
          </div>
          <div className="charts-grid" style={{ marginBottom: 24 }}>
            <div className="charts-grid-full">
              <SkeletonChart />
            </div>
          </div>
          <div className="activity-panel">
            <SkeletonRows count={5} />
          </div>
        </>
      ) : !hasApis ? (
        <EmptyState
          title="No APIs to analyze yet"
          message="Add and monitor endpoints from the Endpoints page to see analytics here."
        />
      ) : (
        <>
          {/* Summary cards */}
          <div className="summary-grid">
            {summaryCards.map((card, i) => (
              <div
                className={`summary-card analytics-slide delay-${i + 1}`}
                key={card.label}
                style={{ "--accent-color": card.color, "--accent-bg": `${card.color}1f` }}
              >
                <div className="summary-card-icon">{card.icon}</div>
                <div className="summary-card-body">
                  <div className="summary-card-value">{card.value}</div>
                  <div className="summary-card-label">{card.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Fastest / Slowest spotlight */}
          <div className="spotlight-grid">
            <div className="spotlight-card analytics-slide delay-1">
              <div className="spotlight-icon fastest">
                <FiZap />
              </div>
              <div className="spotlight-body">
                <div className="spotlight-label">Fastest API</div>
                <div className="spotlight-name">
                  {derived.fastest?.name || "No data yet"}
                </div>
                {derived.fastest && (
                  <div className="spotlight-meta">
                    <strong>{getResponseTime(derived.fastest)}ms</strong> response time
                  </div>
                )}
              </div>
            </div>

            <div className="spotlight-card analytics-slide delay-2">
              <div className="spotlight-icon slowest">
                <FiTrendingDown />
              </div>
              <div className="spotlight-body">
                <div className="spotlight-label">Slowest API</div>
                <div className="spotlight-name">
                  {derived.slowest?.name || "No data yet"}
                </div>
                {derived.slowest && (
                  <div className="spotlight-meta">
                    <strong>{getResponseTime(derived.slowest)}ms</strong> response time
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="charts-grid">
            <div className="analytics-slide delay-1">
              <ResponseChart data={derived.lineChartData} />
            </div>
            <div className="analytics-slide delay-2">
              <StatusPieChart data={derived.pieChartData} />
            </div>
          </div>

          <div className="charts-grid" style={{ marginBottom: 24 }}>
            <div className="charts-grid-full analytics-slide delay-3">
              <ResponseBarChart data={derived.barChartData} />
            </div>
          </div>

          {/* Recent activity */}
          <div className="activity-panel analytics-slide delay-4">
            <div className="activity-panel-header">
              <h3>Recent Activity</h3>
              <span>{derived.recentActivity.length} endpoints</span>
            </div>

            {derived.recentActivity.length > 0 ? (
              <div className="activity-list">
                {derived.recentActivity.map((api, idx) => {
                  const status = getStatusLabel(api);
                  const iconClass =
                    status === "Active" ? "up" : status === "Down" ? "down" : "unknown";
                  const lastChecked = api.lastChecked || api.updatedAt || api.checkedAt;

                  return (
                    <div className="activity-row" key={api.id ?? api._id ?? idx}>
                      <div className={`activity-status-icon ${iconClass}`}>
                        {status === "Active" ? (
                          <FiCheckCircle />
                        ) : status === "Down" ? (
                          <FiXCircle />
                        ) : (
                          <FiActivity />
                        )}
                      </div>
                      <div className="activity-info">
                        <strong>{api.name || "Unnamed endpoint"}</strong>
                        <span>{api.url || api.path}</span>
                      </div>
                      <div className="activity-meta">
                        <div className="activity-response-time">
                          {getResponseTime(api)}ms
                        </div>
                        <div className="activity-time-ago">{timeAgo(lastChecked)}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <EmptyState compact message="No recent activity yet" />
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Analytics;
