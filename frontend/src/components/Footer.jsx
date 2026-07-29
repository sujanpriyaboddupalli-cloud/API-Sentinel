import React from "react";
import { FiGithub } from "react-icons/fi";
import "../styles/footer.css";

const APP_VERSION = "1.0.0";
const GITHUB_URL = "https://github.com/your-username/api-sentinel";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-left">
        <svg
          className="footer-logo"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="footerLogoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3b82f6" />
              <stop offset="1" stopColor="#818cf8" />
            </linearGradient>
          </defs>
          <path
            d="M20 3l14 5v10c0 9-6 15.5-14 19-8-3.5-14-10-14-19V8l14-5z"
            fill="url(#footerLogoGrad)"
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
        <span>
          Built by <strong>Priya S.</strong>
        </span>
        <span className="footer-divider" />
        <span>&copy; {year} API Sentinel. All rights reserved.</span>
      </div>

      <div className="footer-right">
        <span className="footer-version">v{APP_VERSION}</span>
        <a
          className="footer-link"
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FiGithub /> GitHub
        </a>
      </div>
    </footer>
  );
};

export default Footer;
