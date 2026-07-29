import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { FiTrendingUp } from "react-icons/fi";
import EmptyState from "./EmptyState";
import "../styles/charts.css";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      <div className="chart-tooltip-value">
        {payload[0].value}ms response time
      </div>
    </div>
  );
};

/**
 * ResponseChart
 * props:
 *  - data: array of { name, responseTime }
 */
const ResponseChart = ({ data }) => {
  const hasData = Array.isArray(data) && data.length > 0;

  return (
    <div className="chart-panel">
      <div className="chart-panel-header">
        <div className="chart-panel-title">
          <div className="chart-panel-icon">
            <FiTrendingUp />
          </div>
          <div>
            <h3>Response Time Trend</h3>
            <p>Latest response time across monitored endpoints</p>
          </div>
        </div>
        {hasData && <span className="chart-panel-badge">{data.length} endpoints</span>}
      </div>

      {hasData ? (
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: "var(--text-muted)", fontSize: 11.5 }}
              tickLine={false}
              axisLine={{ stroke: "var(--border-color)" }}
              interval={0}
              angle={-20}
              textAnchor="end"
              height={50}
            />
            <YAxis
              tick={{ fill: "var(--text-muted)", fontSize: 11.5 }}
              tickLine={false}
              axisLine={false}
              unit="ms"
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "var(--primary-color)", strokeWidth: 1, strokeDasharray: "4 4" }} />
            <Line
              type="monotone"
              dataKey="responseTime"
              stroke="#3b82f6"
              strokeWidth={2.5}
              dot={{ r: 3, fill: "#3b82f6", strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <EmptyState compact message="No response time data yet" />
      )}
    </div>
  );
};

export default ResponseChart;
