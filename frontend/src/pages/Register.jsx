import React, { useMemo, useState } from "react";
import { useNavigate, Navigate, Link } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiUserPlus,
  FiAlertCircle,
  FiLoader,
  FiShield,
  FiArrowRight,
} from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "../context/AuthContext";
import "../styles/login.css";

const Register = () => {
  const { isAuthenticated, register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Decorative floating particles for the background — purely visual, generated once.
  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 3,
        duration: 10 + Math.random() * 12,
        delay: Math.random() * 12,
      })),
    []
  );

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill in all fields");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setSubmitting(true);
    try {
      await register(name.trim(), email.trim(), password);
      toast.success("Account created — welcome to API Sentinel!");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Could not create your account. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-bg-glow-1" />
      <div className="login-bg-glow-2" />
      <div className="login-bg-glow-3" />

      {particles.map((p) => (
        <span
          key={p.id}
          className="login-particle"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      <div className="login-card">
        <div className="login-mini-brand">
          <div className="login-mini-brand-icon">
            <FiShield />
          </div>
          <div className="login-mini-brand-text">
            API<span>Sentinel</span>
          </div>
        </div>

        <h1 className="login-title">Create your account</h1>
        <p className="login-subtitle">
          Start monitoring your APIs in minutes.
        </p>

        <form onSubmit={handleSubmit} className="login-form" noValidate>
          <div className="login-field">
            <label htmlFor="register-name">Full name</label>
            <div className={`login-input-wrap ${error ? "has-error" : ""}`}>
              <FiUser />
              <input
                id="register-name"
                type="text"
                autoComplete="name"
                placeholder="Priya S."
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
              />
            </div>
          </div>

          <div className="login-field">
            <label htmlFor="register-email">Email</label>
            <div className={`login-input-wrap ${error ? "has-error" : ""}`}>
              <FiMail />
              <input
                id="register-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
              />
            </div>
          </div>

          <div className="login-field">
            <label htmlFor="register-password">Password</label>
            <div className={`login-input-wrap ${error ? "has-error" : ""}`}>
              <FiLock />
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
              />
              <button
                type="button"
                className="login-toggle-visibility"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <div className="login-field">
            <label htmlFor="register-confirm-password">Confirm password</label>
            <div className={`login-input-wrap ${error ? "has-error" : ""}`}>
              <FiLock />
              <input
                id="register-confirm-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setError("");
                }}
              />
            </div>
          </div>

          {error && (
            <div className="login-error">
              <FiAlertCircle /> {error}
            </div>
          )}

          <button type="submit" className="login-submit-btn" disabled={submitting}>
            {submitting ? (
              <>
                <FiLoader className="spin" /> Creating account...
              </>
            ) : (
              <>
                <FiUserPlus /> Create Account
              </>
            )}
          </button>
        </form>

        <div className="login-divider">OR</div>

        <div className="login-footer">
          Already have an account?{" "}
          <Link to="/login">
            Sign in <FiArrowRight />
          </Link>
        </div>
      </div>

      <ToastContainer position="top-right" theme="dark" autoClose={3000} newestOnTop />
    </div>
  );
};

export default Register;
