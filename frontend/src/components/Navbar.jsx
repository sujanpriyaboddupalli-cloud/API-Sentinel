import React from "react";
import { useNavigate } from "react-router-dom";
import { FiMenu, FiSearch, FiBell, FiLogOut } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  const initials = (user?.name || "?")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="navbar-menu-btn" onClick={onMenuClick}>
          <FiMenu />
        </button>

        <div className="navbar-title">
          <h1>Dashboard</h1>
          <p>Real-time API health &amp; performance overview</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-search">
          <FiSearch />
          <input type="text" placeholder="Search endpoints..." />
        </div>

        <button className="navbar-icon-btn" aria-label="Notifications">
          <FiBell />
          <span className="navbar-badge" />
        </button>

        <button
          className="navbar-icon-btn"
          aria-label="Log out"
          title="Log out"
          onClick={handleLogout}
        >
          <FiLogOut />
        </button>

        <div className="navbar-divider" />

        <div className="navbar-profile">
          <div className="navbar-avatar">{initials || "?"}</div>
          <div className="navbar-profile-info">
            <span>{user?.name || "Guest"}</span>
            <small>{user?.email || ""}</small>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;