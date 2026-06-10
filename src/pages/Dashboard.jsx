// pages/Dashboard.jsx – FreelanceConnect – EC02
//
// Tableau de bord affiché après connexion. Le contenu est rendu à l'intérieur
// de DashboardLayout (via <Outlet />), donc cette page ne gère que son contenu.
// Le rendu est conditionnel selon le rôle de l'utilisateur connecté.

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./Dashboard.css";
import { useMemo } from "react";
import { applications, missions } from "../mockData.js";

export function useApplications() {
  const { user } = useAuth();
  const freelancerId = user?.data?.id ?? null;

  return useMemo(() => {
    if (!freelancerId) return [];

    return applications
      .filter((application) => application.freelancerId === freelancerId)
      .map((application) => ({
        ...application,
        mission:
          missions.find((mission) => mission.id === application.missionId) ??
          null,
      }));
  }, [freelancerId]);
}

function StatCard({ label, value }) {
  return (
    <div className="card stat-card">
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
    </div>
  );
}

const STATUS_MODIFIERS = {
    "en attente": "pending",
    "acceptée": "accepted",
    "refusée": "rejected",
  };
  
  export function StatusBadge({ status }) {
    const modifier = STATUS_MODIFIERS[status] ?? "pending";
  
    return (
      <span className={`status-badge status-badge--${modifier}`}>{status}</span>
    );
  }

function FreelanceDashboard() {
  const applications = useApplications();

  const pending = applications.filter((a) => a.status === "en attente").length;
  const accepted = applications.filter((a) => a.status === "acceptée").length;
  const recent = applications.slice(0, 3);

  return (
    <>
      <section className="dashboard-stats">
        <StatCard label="Candidatures envoyées" value={applications.length} />
        <StatCard label="En attente" value={pending} />
        <StatCard label="Acceptées" value={accepted} />
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section__head">
          <h2 className="dashboard-section__title">Candidatures récentes</h2>
          <Link to="/my-applications" className="btn btn-secondary">
            Voir tout
          </Link>
        </div>

        {recent.length > 0 ? (
          <div className="dashboard-list">
            {recent.map((application) => (
              <article className="card application-item">
      <div className="application-item__head">
        <div>
          <h3 className="application-item__title">{application.mission.title}</h3>
          <h4 className="application-item__subtitle">{application.mission.description}</h4>
        </div>
        <StatusBadge status={application.status} />
      </div>
      </article>
            ))}
          </div>
        ) : (
          <div className="empty-state" role="status">
          <p className="empty-state__title">Aucune candidature</p>
          {message && <p className="empty-state__message">Vous n'avez pas encore postulé à une mission.</p>}
        </div>
        )}
      </section>
    </>
  );
}



export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <p className="dashboard-welcome">
        Bonjour <strong>{user?.displayName}</strong>, voici votre activité.
      </p>
        <FreelanceDashboard />
    </div>
  );
}
