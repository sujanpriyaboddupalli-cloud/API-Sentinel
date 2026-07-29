import React from "react";
import "../styles/statcard.css";

const StatCard = ({ title, value, icon, color }) => {
  return (
    <div className="stat-card">
      <div
        className="stat-card-icon"
        style={{ backgroundColor: color || "#3b82f6" }}
      >
        {icon}
      </div>

      <div className="stat-card-content">
        <h2>{value}</h2>
        <p>{title}</p>
      </div>
    </div>
  );
};

export default StatCard;