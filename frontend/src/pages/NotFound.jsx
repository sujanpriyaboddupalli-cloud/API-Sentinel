import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiHome, FiArrowLeft } from "react-icons/fi";
import "../styles/notfound.css";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="page-content">
      <div className="notfound-page">
        <svg
          className="notfound-illustration"
          viewBox="0 0 240 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="nfGrad" x1="0" y1="0" x2="240" y2="200" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3b82f6" />
              <stop offset="1" stopColor="#818cf8" />
            </linearGradient>
          </defs>
          <ellipse cx="120" cy="176" rx="70" ry="10" fill="var(--border-color)" opacity="0.5" />
          <rect x="45" y="40" width="150" height="110" rx="14" fill="var(--card-color)" stroke="var(--border-color)" strokeWidth="2" />
          <circle cx="70" cy="62" r="5" fill="#ef4444" />
          <circle cx="88" cy="62" r="5" fill="#f59e0b" />
          <circle cx="106" cy="62" r="5" fill="#22c55e" />
          <line x1="45" y1="76" x2="195" y2="76" stroke="var(--border-color)" strokeWidth="2" />
          <circle cx="120" cy="115" r="30" fill="url(#nfGrad)" opacity="0.15" />
          <circle cx="120" cy="115" r="30" stroke="url(#nfGrad)" strokeWidth="3" fill="none" strokeDasharray="6 5" />
          <path
            d="M110 115a10 10 0 1 1 12 9.8"
            stroke="url(#nfGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="122" cy="132" r="2.6" fill="url(#nfGrad)" />
        </svg>

        <div className="notfound-code">404</div>
        <h2 className="notfound-title">This route isn't being monitored</h2>
        <p className="notfound-message">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to a page that's actually online.
        </p>

        <div className="notfound-actions">
          <Link to="/dashboard" className="notfound-btn primary">
            <FiHome /> Back to Dashboard
          </Link>
          <button className="notfound-btn secondary" onClick={() => navigate(-1)}>
            <FiArrowLeft /> Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
