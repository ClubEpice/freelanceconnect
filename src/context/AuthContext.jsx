// context/AuthContext.jsx – FreelanceConnect – EC02
// Fichier fourni. Ne pas modifier.
//
// Fournit l'utilisateur connecté à l'ensemble de l'arbre de composants
// via le hook useAuth().
//
// Utilisation dans un composant :
//   import { useAuth } from "../context/AuthContext.jsx";
//   const { user, login, logout } = useAuth();
//
// L'objet `user` contient :
//   - id          : identifiant utilisateur
//   - role        : "freelance" ou "entreprise"
//   - displayName : nom affiché dans l'interface
//   - data        : objet complet depuis mockData (freelancers ou companies)
//
// login(role) connecte l'utilisateur correspondant au rôle passé en argument
// et redirige vers /dashboard.
// logout() déconnecte l'utilisateur et redirige vers /login.

import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserByRole } from "../auth.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  function login(role) {
    const resolvedUser = getUserByRole(role);
    if (resolvedUser) {
      setUser(resolvedUser);
      navigate("/dashboard", { replace: true });
    }
  }

  function logout() {
    setUser(null);
    navigate("/login", { replace: true });
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider.");
  }
  return context;
}
