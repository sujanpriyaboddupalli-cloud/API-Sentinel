import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiShield,
  FiActivity,
  FiBarChart2,
  FiLock,
  FiClock,
  FiGrid,
  FiZap,
  FiArrowRight,
  FiMenu,
  FiX,
  FiGithub,
  FiCheckCircle,
} from "react-icons/fi";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJsonwebtokens,
  SiAxios,
} from "react-icons/si";
import { useAuth } from "../context/AuthContext";
import "../styles/landing.css";

const FEATURES = [
  {
    icon: <FiActivity />,
    title: "Live API Monitoring",
    desc: "Continuously checks your endpoints and surfaces status changes the moment they happen.",
  },
  {
    icon: <FiBarChart2 />,
    title: "Performance Analytics",
    desc: "Visual breakdowns of response times, uptime, and trends across every monitored endpoint.",
  },
  {
    icon: <FiLock />,
    title: "JWT Authentication",
    desc: "Every session is secured with signed JSON Web Tokens and hashed credentials end-to-end.",
  },
  {
    icon: <FiClock />,
    title: "Response Time Tracking",
    desc: "Track latency per endpoint over time to catch slowdowns before they become outages.",
  },
  {
    icon: <FiShield />,
    title: "Secure API Management",
    desc: "Add, edit, check, and remove monitored endpoints from a single protected dashboard.",
  },
  {
    icon: <FiGrid />,
    title: "Interactive Dashboard",
    desc: "A clean, real-time view of your entire API surface — built for fast, confident decisions.",
  },
];

const TECH_STACK = [
  { icon: <SiReact />, label: "React" },
  { icon: <SiNodedotjs />, label: "Node.js" },
  { icon: <SiExpress />, label: "Express.js" },
  { icon: <SiMongodb />, label: "MongoDB" },
  { icon: <SiJsonwebtokens />, label: "JWT" },
  { icon: <SiAxios />, label: "Axios" },
];

const GITHUB_URL = "https://github.com/your-username/api-sentinel";

const Landing = () => {
  const { isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const year = new Date().getFullYear();

  return (
    <div className="landing-page">
      <div className="landing-bg-glow-1" />
      <div className="landing-bg-glow-2" />
      <div className="landing-bg-glow-3" />

      {/* ---------------- Navbar ---------------- */}
      <header className="landing-navbar">
        <div className="landing-brand">
          <div className="landing-brand-icon">
            <FiShield />
          </div>
          <div className="landing-brand-text">
            API<span>Sentinel</span>
          </div>
        </div>

        <nav className="landing-nav-links">
          <a href="#features">Features</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            Documentation
          </a>
          <a href="#footer">About</a>
          <a href="#footer">Contact</a>
        </nav>

        <div className="landing-nav-actions">
          {isAuthenticated ? (
            <Link to="/dashboard" className="landing-btn landing-btn-primary">
              Go to Dashboard <FiArrowRight />
            </Link>
          ) : (
            <>
              <Link to="/login" className="landing-btn landing-btn-ghost">
                Sign In
              </Link>
              <Link to="/register" className="landing-btn landing-btn-primary">
                Get Started
              </Link>
            </>
          )}
          <button
            className="landing-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>

      {/* ---------------- Hero ---------------- */}
      <section className="landing-hero">
        <div className="landing-hero-copy">
          <div className="landing-hero-badge">
            <FiZap /> Enterprise-grade API monitoring
          </div>

          <h1 className="landing-hero-title">
            Monitor. Analyze.{" "}
            <span className="gradient-word">Protect.</span>
          </h1>

          <p className="landing-hero-subtitle">
            Enterprise-grade API Monitoring Platform built using React,
            Node.js, Express, MongoDB and JWT Authentication.
          </p>

          <div className="landing-hero-actions">
            {isAuthenticated ? (
              <Link to="/dashboard" className="landing-btn landing-btn-primary landing-btn-lg">
                Go to Dashboard <FiArrowRight />
              </Link>
            ) : (
              <>
                <Link to="/register" className="landing-btn landing-btn-primary landing-btn-lg">
                  Get Started <FiArrowRight />
                </Link>
                <Link to="/login" className="landing-btn landing-btn-ghost landing-btn-lg">
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>

        {/* CSS-only dashboard preview — no images */}
        <div className="landing-preview-wrap">
          <div className="landing-preview-float-badge badge-1">
            <FiCheckCircle /> All systems operational
          </div>
          <div className="landing-preview-float-badge badge-2">
            <FiZap /> 99.9% uptime
          </div>

          <div className="landing-preview">
            <div className="landing-preview-topbar">
              <span className="landing-preview-dot" />
              <span className="landing-preview-dot" />
              <span className="landing-preview-dot" />
            </div>

            <div className="landing-preview-stats">
              <div className="landing-preview-stat">
                <div className="landing-preview-stat-label">Endpoints</div>
                <div className="landing-preview-stat-value">24</div>
              </div>
              <div className="landing-preview-stat">
                <div className="landing-preview-stat-label">Active</div>
                <div className="landing-preview-stat-value success">21</div>
              </div>
              <div className="landing-preview-stat">
                <div className="landing-preview-stat-label">Avg RT</div>
                <div className="landing-preview-stat-value accent">118ms</div>
              </div>
            </div>

            <div className="landing-preview-chart">
              <div className="landing-preview-chart-header">
                <span>Response Time</span>
                <span>Last 12 checks</span>
              </div>
              <div className="landing-preview-bars">
                {[38, 52, 30, 64, 48, 70, 42, 58, 34, 66, 50, 46].map((h, i) => (
                  <div
                    key={i}
                    className="landing-preview-bar"
                    style={{ height: `${h}%`, animationDelay: `${i * 0.05}s` }}
                  />
                ))}
              </div>
            </div>

            <div className="landing-preview-rows">
              <div className="landing-preview-row">
                <div className="landing-preview-row-left">
                  <span className="landing-preview-status-dot" />
                  auth-service
                </div>
                <div className="landing-preview-row-right">92ms</div>
              </div>
              <div className="landing-preview-row">
                <div className="landing-preview-row-left">
                  <span className="landing-preview-status-dot" />
                  payments-api
                </div>
                <div className="landing-preview-row-right">145ms</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Features ---------------- */}
      <section className="landing-section" id="features">
        <div className="landing-section-header">
          <div className="landing-section-eyebrow">Features</div>
          <h2 className="landing-section-title">Everything you need to stay online</h2>
          <p className="landing-section-desc">
            Purpose-built tools for tracking the health and performance of
            every API you rely on.
          </p>
        </div>

        <div className="landing-features-grid">
          {FEATURES.map((f) => (
            <div className="landing-feature-card" key={f.title}>
              <div className="landing-feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Technology ---------------- */}
      <section className="landing-section" id="technology">
        <div className="landing-section-header">
          <div className="landing-section-eyebrow">Under the hood</div>
          <h2 className="landing-section-title">Built on a modern stack</h2>
          <p className="landing-section-desc">
            A production-ready MERN foundation with secure, token-based
            authentication.
          </p>
        </div>

        <div className="landing-tech-grid">
          {TECH_STACK.map((t) => (
            <div className="landing-tech-item" key={t.label}>
              {t.icon}
              <span>{t.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="landing-footer" id="footer">
        <div className="landing-footer-top">
          <div className="landing-footer-brand">
            <div className="landing-footer-brand-row">
              <div className="landing-brand-icon">
                <FiShield />
              </div>
              <div className="landing-brand-text">
                API<span>Sentinel</span>
              </div>
            </div>
            <p>
              Enterprise-grade API monitoring built with React, Node.js,
              Express, MongoDB and JWT Authentication. Built by Priya S.
            </p>
          </div>

          <div className="landing-footer-col">
            <h4>Product</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#technology">Technology</a></li>
              <li>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  Documentation
                </a>
              </li>
            </ul>
          </div>

          <div className="landing-footer-col">
            <h4>Account</h4>
            <ul>
              <li><Link to="/login">Sign In</Link></li>
              <li><Link to="/register">Create Account</Link></li>
              {isAuthenticated && (
                <li><Link to="/dashboard">Dashboard</Link></li>
              )}
            </ul>
          </div>

          <div className="landing-footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#footer">About</a></li>
              <li><a href="#footer">Contact</a></li>
              <li>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="landing-footer-bottom">
          <span>&copy; {year} API Sentinel. All rights reserved.</span>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            <FiGithub /> View on GitHub
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Landing;