// App.jsx – FreelanceConnect – EC02
// Fichier fourni comme point de départ. À compléter.
//
// ─────────────────────────────────────────────
// VOTRE TRAVAIL COMMENCE ICI
// ─────────────────────────────────────────────
//
// Ce fichier contient le routing minimal pour que le projet démarre
// et affiche la page de connexion (Login.jsx).
//
// Structure cible à atteindre :
//
//   /login                       → Login (fourni)
//   /*  (RequireAuth)
//     DashboardLayout
//       /dashboard               → DashboardFreelance ou DashboardEntreprise
//       /my-applications         → MyApplications  (profil freelance)
//       /received-applications   → ReceivedApplications  (profil entreprise)
//       /*                       → redirection vers /dashboard
//
// ─────────────────────────────────────────────
// IMPORTANT : AuthProvider dépend de useNavigate.
// Il doit être placé à l'intérieur de <BrowserRouter> (dans main.jsx),
// pas en dehors. La structure actuelle est correcte, ne pas déplacer
// AuthProvider hors de ce fichier.
// ─────────────────────────────────────────────

import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import MyApplications from "./pages/MyApplications.jsx";
import ReceivedApplications from "./pages/ReceivedApplications.jsx";
import Login from "./pages/Login.jsx";
import { RequireAuth } from "./components/layout/RequireAuth.jsx";
import { DashboardLayout } from "./components/layout/DashboardLayout.jsx" 

export default function App() {
return (
<AuthProvider>
<Routes>
{/* Route publique */}
<Route path="/login" element={<Login />} />
{/* Routes protégées */}
<Route element={<RequireAuth><DashboardLayout /></RequireAuth>}>
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/my-applications" element={<MyApplications />} />
<Route path="/received-applications" element={<ReceivedApplications />} />
<Route path="/*" element={<Navigate to="/dashboard" replace />} />
</Route>
</Routes>
</AuthProvider>
);
}

