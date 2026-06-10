// pages/MyApplications.jsx – FreelanceConnect – EC02
//
// Liste des candidatures du freelance connecté (profil "freelance").
// Rendue dans DashboardLayout via <Outlet /> : ne gère que son contenu.

import "./MyApplications.css";
import { applications, missions } from "../mockData.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useMemo } from "react";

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

export default function MyApplications() {
  const applications = useApplications();

  if (applications.length === 0) {
    return (
      <div className="empty-state" role="status">
      <p className="empty-state__title">Aucune candidature</p>
      {message && <p className="empty-state__message">Vous n'avez pas encore postulé à une mission.</p>}
    </div>
    );
  }

  return (
    <section className="applications-page">
      <p className="applications-page__count">
        {applications.length} candidature{applications.length > 1 ? "s" : ""}
      </p>

      <div className="applications-page__list">
        {applications.map((application) => (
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
    </section>
  );
}
