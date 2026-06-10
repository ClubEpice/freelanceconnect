// components/layout/DashboardLayout.jsx – FreelanceConnect – EC02
// Fichier fourni à titre de base. Peut être modifié librement.
//
// Layout parent commun à toutes les pages authentifiées.
// Assemble la Sidebar, le Header et la zone de contenu principale via <Outlet />.
// Inclut la navigation mobile (barre inférieure fixe) pour les écrans < 748 px.
//
// Utilisation dans App.jsx (React Router v6) :
//   <Route element={<DashboardLayout />}>
//     <Route path="/dashboard" element={<Dashboard />} />
//     ...
//   </Route>

import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { Header } from "./Header.jsx";
import { Sidebar } from "./Sidebar.jsx";

const IconDashboard = () => (
  <svg
    width="20"
    height="20"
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

const IconApplications = () => (
  <svg
    width="20"
    height="20"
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

const mobileNavFreelance = [
  { to: "/dashboard", label: "Accueil", Icon: IconDashboard },
  { to: "/my-applications", label: "Candidatures", Icon: IconApplications },
];

const mobileNavEntreprise = [
  { to: "/dashboard", label: "Accueil", Icon: IconDashboard },
  { to: "/received-applications", label: "Reçues", Icon: IconApplications },
];

export function DashboardLayout() {
  const { user } = useAuth();
  const mobileNav =
    user?.role === "entreprise" ? mobileNavEntreprise : mobileNavFreelance;

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="app-main">
        <Header />
        <main className="app-content" id="main-content" tabIndex={-1}>
          <Outlet />
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Navigation mobile">
        {mobileNav.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `mobile-nav-item${isActive ? " active" : ""}`
            }
          >
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default DashboardLayout;