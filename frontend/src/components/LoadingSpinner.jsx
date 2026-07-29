import React from "react";
import "../styles/loading.css";

/**
 * LoadingSpinner
 * props:
 *  - text: string (optional) - message under the spinner
 *  - size: "sm" | "md" | "lg" (optional, default "md")
 *  - fullBlock: boolean - render inside a centered padded block (default true)
 */
export const LoadingSpinner = ({ text, size = "md", fullBlock = true }) => {
  const spinner = (
    <div className={`loading-spinner ${size !== "md" ? size : ""}`} />
  );

  if (!fullBlock) return spinner;

  return (
    <div className="loading-block">
      {spinner}
      {text && <span className="loading-block-text">{text}</span>}
    </div>
  );
};

/**
 * SkeletonCard - mimics a summary/stat card while loading
 */
export const SkeletonCard = () => (
  <div className="skeleton-card">
    <div className="skeleton skeleton-icon" />
    <div className="skeleton skeleton-line wide" />
    <div className="skeleton skeleton-line value" />
  </div>
);

/**
 * SkeletonChart - mimics a chart panel while loading
 */
export const SkeletonChart = () => (
  <div className="skeleton skeleton-chart" />
);

/**
 * SkeletonRows - mimics list rows (e.g. recent activity) while loading
 */
export const SkeletonRows = ({ count = 5 }) => (
  <div>
    {Array.from({ length: count }).map((_, i) => (
      <div className="skeleton skeleton-row" key={i} />
    ))}
  </div>
);

export default LoadingSpinner;
