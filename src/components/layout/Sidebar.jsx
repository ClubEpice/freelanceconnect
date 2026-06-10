// components/layout/Sidebar.jsx – FreelanceConnect – EC02
// Fichier fourni à titre de base. Peut être modifié librement

import { NavLink } from "react-router-dom";
import logo from "../../assets/logo.svg";
import { useAuth } from "../../context/AuthContext.jsx";
import "./Sidebar.css";

const navFreelance = [
  { to: "/dashboard", label: "Tableau de bord", icon: IconDashboard },
  { to: "/my-applications", label: "Mes candidatures", icon: IconApplications },
];

const navEntreprise = [
  { to: "/dashboard", label: "Tableau de bord", icon: IconDashboard },
  {
    to: "/received-applications",
    label: "Candidatures reçues",
    icon: IconApplications,
  },
];

function IconDashboard() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function IconApplications() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="9" y1="13" x2="15" y2="13" />
      <line x1="9" y1="17" x2="13" y2="17" />
    </svg>
  );
}

function IconLogout() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

export function Sidebar() {
  const { user, logout } = useAuth();
  const navItems = user?.role === "entreprise" ? navEntreprise : navFreelance;

  return (
    <aside className="app-sidebar" aria-label="Navigation principale">
      <div className="sidebar-logo">
        <img src={logo} alt="FreelanceConnect" className="sidebar-logo-img" />
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `sidebar-nav-item${isActive ? " sidebar-nav-item--active" : ""}`
              }
              aria-current={({ isActive }) => (isActive ? "page" : undefined)}
            >
              <span className="sidebar-nav-icon" aria-hidden="true">
                <Icon />
              </span>
              <span className="sidebar-label">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-user-avatar" aria-hidden="true">
            {(user?.displayName || "U")[0].toUpperCase()}
          </div>
          <div className="sidebar-label sidebar-user-info">
            <span className="sidebar-user-name">
              {user?.displayName || "Utilisateur"}
            </span>
            <span className="sidebar-user-role">
              {user?.role === "entreprise" ? "Entreprise" : "Freelance"}
            </span>
          </div>
        </div>
        <button
          className="sidebar-logout"
          onClick={logout}
          aria-label="Se déconnecter"
        >
          <IconLogout />
          <span className="sidebar-label">Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}
