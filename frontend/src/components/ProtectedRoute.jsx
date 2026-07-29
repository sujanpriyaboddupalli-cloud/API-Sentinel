import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LoadingSpinner } from "./LoadingSpinner";

/**
 * Wrap any route element that should require login.
 * Usage: <ProtectedRoute><SomePage /></ProtectedRoute>
 *
 * Waits for AuthContext to finish restoring the session (e.g. on a hard
 * page refresh) before deciding to redirect, so a logged-in user isn't
 * briefly bounced to /login while their token is still being verified.
 */
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <LoadingSpinner text="Checking your session..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
