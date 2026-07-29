import React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { FiPieChart } from "react-icons/fi";
import EmptyState from "./EmptyState";
import "../styles/charts.css";

const COLORS = {
  Active: "#22c55e",
  Down: "#ef4444",
  Monitoring: "#f59e0b",
  Unknown: "#94a3b8",
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const entry = payload[0];
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{entry.name}</div>
      <div className="chart-tooltip-value">{entry.value} endpoints</div>
    </div>
  );
};

/**
 * StatusPieChart
 * props:
 *  - data: array of { name: "Active" | "Down" | "Monitoring" | "Unknown", value: number }
 */
const StatusPieChart = ({ data }) => {
  const filtered = (data || []).filter((d) => d.value > 0);
  const hasData = filtered.length > 0;

  return (
    <div className="chart-panel">
      <div className="chart-panel-header">
        <div className="chart-panel-title">
          <div className="chart-panel-icon">
            <FiPieChart />
          </div>
          <div>
            <h3>API Status</h3>
            <p>Current health distribution</p>
          </div>
        </div>
      </div>

      {hasData ? (
        <>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={filtered}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                strokeWidth={0}
              >
                {filtered.map((entry) => (
                  <Cell key={entry.name} fill={COLORS[entry.name] || "#3b82f6"} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="chart-legend">
            {filtered.map((entry) => (
              <div className="chart-legend-item" key={entry.name}>
                <span
                  className="chart-legend-dot"
                  style={{ backgroundColor: COLORS[entry.name] || "#3b82f6" }}
                />
                {entry.name} ({entry.value})
              </div>
            ))}
          </div>
        </>
      ) : (
        <EmptyState compact message="No status data yet" />
      )}
    </div>
  );
};

export default StatusPieChart;
