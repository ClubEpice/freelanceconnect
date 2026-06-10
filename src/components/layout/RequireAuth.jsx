// RequireAuth.jsx — Ne pas modifier ce fichier

/* RequireAuth est un composant garde-route. 
Son rôle est d'intercepter toute tentative d'accès à une page protégée 
quand aucun utilisateur n'est connecté, et de rediriger vers /login.
*/

import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function RequireAuth({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}


export default RequireAuth;