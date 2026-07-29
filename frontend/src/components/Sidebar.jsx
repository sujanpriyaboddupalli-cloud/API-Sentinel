import React from "react";
import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiActivity,
  FiServer,
  FiAlertCircle,
  FiClock,
  FiBarChart2,
  FiSettings,
} from "react-icons/fi";
import "../styles/sidebar.css";

const navItems = [
  { label: "Dashboard", icon: <FiGrid />, path: "/dashboard" },
  { label: "Endpoints", icon: <FiServer />, path: "/dashboard/endpoints" },
  { label: "Analytics", icon: <FiBarChart2 />, path: "/dashboard/analytics" },

];

const preferenceItems = [
  { label: "Settings", icon: <FiSettings />, path: "/dashboard/settings" },
];

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">
            <svg viewBox="0 0 40 40" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M20 3l14 5v10c0 9-6 15.5-14 19-8-3.5-14-10-14-19V8l14-5z"
                fill="#fff"
                opacity="0.95"
              />
              <path
                d="M14 20l4 4 8-9"
                stroke="#3b82f6"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </div>
          <div className="sidebar-brand-text">
            API<span>Sentinel</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Main</div>
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.path === "/dashboard"}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}

          <div className="sidebar-section-label">Preferences</div>
          {preferenceItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-status">
            <span className="sidebar-status-dot" />
            <div className="sidebar-status-text">
              <strong>All Systems Operational</strong>
              Monitoring active
            </div>
          </div>
        </div>
      </aside>
      <div
        className={`sidebar-overlay ${isOpen ? "show" : ""}`}
        onClick={onClose}
      />
    </>
  );
};

export default Sidebar;
