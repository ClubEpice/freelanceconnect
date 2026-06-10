// components/layout/Header.jsx – FreelanceConnect – EC02
// Fichier fourni à titre de base. Peut être modifié librement

import { useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import "./Header.css";

const TITRES = {
  "/dashboard": "Tableau de bord",
  "/my-applications": "Mes candidatures",
  "/received-applications": "Candidatures reçues",
  "/missions": "Missions disponibles",
  "/profile": "Mon profil",
  "/post-mission": "Publier une mission",
};

export function Header() {
  const { user } = useAuth();
  const location = useLocation();
  const titre = TITRES[location.pathname] || "FreelanceConnect";
  const initiale = (user?.displayName || "U")[0].toUpperCase();

  return (
    <header className="app-header">
      <h1 className="header-titre">{titre}</h1>
      <div className="header-user" aria-label="Utilisateur connecté">
        <span className="header-user-name">{user?.displayName || ""}</span>
        <div className="header-user-avatar" aria-hidden="true">
          {initiale}
        </div>
        <span className="header-user-badge">
          {user?.role === "entreprise" ? "Entreprise" : "Freelance"}
        </span>
      </div>
    </header>
  );
}
