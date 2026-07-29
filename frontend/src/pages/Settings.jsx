import React, { useState, useEffect } from "react";
import {
  FiClock,
  FiSliders,
  FiMoon,
  FiInfo,
  FiGithub,
  FiSave,
  FiRotateCcw,
} from "react-icons/fi";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ThemeToggle, { ThemeStatusIcon } from "../components/ThemeToggle";
import { showConfirmationToast } from "../components/ConfirmationToast";

import "../styles/settings.css";

const SETTINGS_KEY = "api-sentinel-settings";
const GITHUB_URL = "https://github.com/your-username/api-sentinel";

const DEFAULT_SETTINGS = {
  refreshInterval: "30",
  defaultLandingPage: "/",
  compactTable: false,
  autoRefresh: true,
  showMillis: true,
};

const REFRESH_OPTIONS = [
  { value: "10", label: "10 seconds" },
  { value: "30", label: "30 seconds" },
  { value: "60", label: "1 minute" },
  { value: "300", label: "5 minutes" },
  { value: "off", label: "Manual only" },
];

const LANDING_OPTIONS = [
  { value: "/", label: "Dashboard" },
  { value: "/endpoints", label: "Endpoints" },
  { value: "/analytics", label: "Analytics" },
];

const loadSettings = () => {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (!stored) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
  } catch {
    return DEFAULT_SETTINGS;
  }
};

const Settings = () => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    setSettings(loadSettings());
  }, []);

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
  };

  const handleSave = () => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    setDirty(false);
    showConfirmationToast(
      "success",
      "Settings saved",
      "Your preferences have been updated successfully."
    );
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS));
    setDirty(false);
    showConfirmationToast(
      "info",
      "Settings reset",
      "All preferences were restored to their defaults."
    );
  };

  return (
    <div className="page-content">
      <div className="dashboard-header">
        <div>
          <h2>Settings</h2>
          <p>Configure monitoring behavior and personalize your workspace</p>
        </div>
      </div>

      <div className="settings-grid">
        <div>
          {/* Monitoring preferences */}
          <div className="settings-panel">
            <div className="settings-panel-header">
              <div className="settings-panel-icon">
                <FiClock />
              </div>
              <div>
                <h3>Monitoring</h3>
                <p>Control how often API Sentinel checks your endpoints</p>
              </div>
            </div>

            <div className="settings-row">
              <div className="settings-row-label">
                <strong>Refresh Interval</strong>
                <span>How frequently dashboard data is auto-refreshed</span>
              </div>
              <select
                className="settings-select"
                value={settings.refreshInterval}
                onChange={(e) => updateSetting("refreshInterval", e.target.value)}
              >
                {REFRESH_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="settings-row">
              <div className="settings-row-label">
                <strong>Auto-Refresh</strong>
                <span>Automatically refresh data at the interval above</span>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={settings.autoRefresh}
                  onChange={(e) => updateSetting("autoRefresh", e.target.checked)}
                />
                <span className="toggle-switch-track">
                  <span className="toggle-switch-thumb" />
                </span>
              </label>
            </div>
          </div>

          {/* Dashboard preferences */}
          <div className="settings-panel">
            <div className="settings-panel-header">
              <div className="settings-panel-icon">
                <FiSliders />
              </div>
              <div>
                <h3>Dashboard Preferences</h3>
                <p>Choose how information is displayed by default</p>
              </div>
            </div>

            <div className="settings-row">
              <div className="settings-row-label">
                <strong>Default Landing Page</strong>
                <span>The page shown right after you open API Sentinel</span>
              </div>
              <select
                className="settings-select"
                value={settings.defaultLandingPage}
                onChange={(e) => updateSetting("defaultLandingPage", e.target.value)}
              >
                {LANDING_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="settings-row">
              <div className="settings-row-label">
                <strong>Compact Table View</strong>
                <span>Show more endpoints per page with tighter row spacing</span>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={settings.compactTable}
                  onChange={(e) => updateSetting("compactTable", e.target.checked)}
                />
                <span className="toggle-switch-track">
                  <span className="toggle-switch-thumb" />
                </span>
              </label>
            </div>

            <div className="settings-row">
              <div className="settings-row-label">
                <strong>Show Response Time in ms</strong>
                <span>Display precise millisecond values across the app</span>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={settings.showMillis}
                  onChange={(e) => updateSetting("showMillis", e.target.checked)}
                />
                <span className="toggle-switch-track">
                  <span className="toggle-switch-thumb" />
                </span>
              </label>
            </div>
          </div>

          <div className="settings-save-bar">
            <button className="settings-reset-btn" onClick={handleReset}>
              <FiRotateCcw style={{ marginRight: 6 }} />
              Reset to defaults
            </button>
            <button className="settings-save-btn" onClick={handleSave} disabled={!dirty}>
              <FiSave /> Save Changes
            </button>
          </div>
        </div>

        <div>
          {/* Appearance */}
          <div className="settings-panel">
            <div className="settings-panel-header">
              <div className="settings-panel-icon">
                <FiMoon />
              </div>
              <div>
                <h3>Appearance</h3>
                <p>Switch between dark and light workspace themes</p>
              </div>
            </div>

            <div className="settings-row">
              <div className="settings-row-label">
                <strong>Theme</strong>
                <span>Applies instantly and remembers your choice</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ color: "var(--text-muted)", fontSize: 16, display: "flex" }}>
                  <ThemeStatusIcon />
                </span>
                <ThemeToggle
                  onChange={(theme) =>
                    showConfirmationToast(
                      "info",
                      `${theme === "light" ? "Light" : "Dark"} theme enabled`,
                      "Your display preference has been updated."
                    )
                  }
                />
              </div>
            </div>
          </div>

          {/* About */}
          <div className="settings-panel">
            <div className="settings-panel-header">
              <div className="settings-panel-icon">
                <FiInfo />
              </div>
              <div>
                <h3>About This Project</h3>
                <p>Project details and technology stack</p>
              </div>
            </div>

            <div className="about-project-card">
              <svg
                className="about-project-logo"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="aboutLogoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#3b82f6" />
                    <stop offset="1" stopColor="#818cf8" />
                  </linearGradient>
                </defs>
                <path
                  d="M20 3l14 5v10c0 9-6 15.5-14 19-8-3.5-14-10-14-19V8l14-5z"
                  fill="url(#aboutLogoGrad)"
                />
                <path
                  d="M14 20l4 4 8-9"
                  stroke="#fff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>

              <div className="about-project-info">
                <h4>API Sentinel</h4>
                <p>
                  A lightweight uptime and performance monitoring dashboard for
                  tracking the health of your API endpoints in real time.
                </p>

                <div className="about-meta-grid">
                  <div className="about-meta-item">
                    <span>Version</span>
                    <strong>1.0.0</strong>
                  </div>
                  <div className="about-meta-item">
                    <span>Backend</span>
                    <strong>localhost:5000</strong>
                  </div>
                </div>

                <div className="about-tech-list">
                  {["React", "Vite", "Axios", "React Router", "Recharts", "React Icons"].map(
                    (tech) => (
                      <span className="about-tech-pill" key={tech}>
                        {tech}
                      </span>
                    )
                  )}
                </div>

                <a
                  className="about-github-link"
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiGithub /> View on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer
        position="top-right"
        theme="dark"
        autoClose={3000}
        newestOnTop
      />
    </div>
  );
};

export default Settings;
