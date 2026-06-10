import { useAuth } from "../context/AuthContext.jsx";
import "./Dashboard.css";
import { Header } from "../components/layout/Header.jsx";
import { Sidebar } from "../components/layout/Sidebar.jsx";
import { Navigate } from "react-router-dom";

export default function Dashboard() {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <Sidebar>
    <Header>
      <h1>Tableau de bord</h1>
    </Header>
    <main className="app-content" id="main-content" tabIndex={-1}>
      <h1>Tableau de bord</h1>
    {/* statistics */}
    <div className="statistics-container">
      <div className="statistics-item">
        <h2>Nombre de missions</h2>
        <p>10</p>
      </div>
      <div className="statistics-item">
        <h2>Nombre de freelances</h2>
        <p>10</p>
      </div>
    </div>
    {user.role === "entreprise" && (
      <div className="offers-container">
        <h2>Offres publiées</h2>
        <p>10</p>
      </div>
    )}
    {user.role === "freelance" && (
      <div className="applications-container">
        <h2>Candidatures</h2>
        <p>10</p>
      </div>
    )}

    {/* reacente activities */}
    <div className="recent-activities">
      <h2>Activités récentes</h2>
      <ul className="recent-activities-list">
        <li className="recent-activity-item">
          <h3>Activité 1</h3>
          <p>Description de l'activité 1</p>
        </li>
        <li className="recent-activity-item">
          <h3>Activité 2</h3>
          <p>Description de l'activité 2</p>
        </li>
        <li className="recent-activity-item">
          <h3>Activité 3</h3>
          <p>Description de l'activité 3</p>
        </li>
        <li className="recent-activity-item">
          <h3>Activité 4</h3>
          <p>Description de l'activité 4</p>
        </li>
      </ul>
    </div>
    </main>
    </Sidebar>
  );
}
