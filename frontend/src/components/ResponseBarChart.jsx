import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import { FiBarChart2 } from "react-icons/fi";
import EmptyState from "./EmptyState";
import "../styles/charts.css";

const barColor = (value, max) => {
  const ratio = max > 0 ? value / max : 0;
  if (ratio > 0.75) return "#ef4444";
  if (ratio > 0.4) return "#f59e0b";
  return "#3b82f6";
};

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
 * ResponseBarChart
 * props:
 *  - data: array of { name, responseTime } - ideally pre-sorted by responseTime desc
 */
const ResponseBarChart = ({ data }) => {
  const hasData = Array.isArray(data) && data.length > 0;
  const maxValue = hasData ? Math.max(...data.map((d) => d.responseTime || 0)) : 0;

  return (
    <div className="chart-panel">
      <div className="chart-panel-header">
        <div className="chart-panel-title">
          <div className="chart-panel-icon">
            <FiBarChart2 />
          </div>
          <div>
            <h3>Slowest Endpoints</h3>
            <p>Response time comparison, highest first</p>
          </div>
        </div>
      </div>

      {hasData ? (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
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
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "rgba(59, 130, 246, 0.06)" }}
            />
            <Bar dataKey="responseTime" radius={[6, 6, 0, 0]} maxBarSize={44}>
              {data.map((entry, index) => (
                <Cell key={index} fill={barColor(entry.responseTime || 0, maxValue)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <EmptyState compact message="No response time data yet" />
      )}
    </div>
  );
};

export default ResponseBarChart;
