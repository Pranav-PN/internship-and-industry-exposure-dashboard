import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const primaryLinks = [
  { path: "/", label: "Overview" },
  { path: "/participation", label: "Signals" },
  { path: "/companies", label: "Companies" },
  { path: "/programs", label: "Programs" },
  { path: "/reviews", label: "Reviews" },
  { path: "/talent", label: "Talent" },
];

const secondaryLinks = [
  { path: "/paid-vs-unpaid", label: "Compare" },
  { path: "/skills", label: "Growth" },
  { path: "/stories", label: "Stories" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const renderLink = (link) => (
    <NavLink
      key={link.path}
      to={link.path}
      className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
      onClick={() => setOpen(false)}
    >
      {link.label}
    </NavLink>
  );

  return (
    <header className="site-header">
      <div className="container nav-shell">
        <Link to="/" className="brand">
          <span className="brand-badge">II</span>
          <div>
            <div style={{ fontWeight: 800 }}>InternInsight</div>
            <div className="subtle" style={{ fontSize: 12 }}>student internship atlas</div>
          </div>
        </Link>

        <div className={`nav-center ${open ? "open" : ""}`}>
          <nav className="nav-links">{primaryLinks.map(renderLink)}</nav>
          <div className="nav-divider" />
          <nav className="nav-links secondary">{secondaryLinks.map(renderLink)}</nav>
        </div>

        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/dashboard" className="ghost-button">
                Dashboard
              </Link>
              <Link to="/talent/apply" className="ghost-button">
                My profile
              </Link>
              <button className="primary-button small" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="ghost-button">
                Login
              </Link>
              <Link to="/register" className="primary-button small">
                Sign up
              </Link>
            </>
          )}
          <button className="menu-button" onClick={() => setOpen((value) => !value)}>
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}
