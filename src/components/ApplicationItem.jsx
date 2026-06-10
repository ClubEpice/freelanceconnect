// components/ApplicationItem.jsx – FreelanceConnect – EC02
//
// Affiche une candidature sous forme de carte.
// La prop `variant` adapte le rendu selon le profil :
//   - "freelance"  : la mission est mise en avant (vue "mes candidatures")
//   - "entreprise" : le candidat est mis en avant (vue "candidatures reçues")
//
// `application` est une candidature enrichie :
//   { id, status, appliedAt, message, mission, freelancer? }

import "./ApplicationItem.css";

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

function formatDate(isoDate) {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

export function ApplicationItem({ application, variant = "freelance" }) {
  const { status, appliedAt, message, mission, freelancer } = application;

  const isEntreprise = variant === "entreprise";

  const title = isEntreprise
    ? freelancer?.name ?? "Freelance inconnu"
    : mission?.title ?? "Mission inconnue";

  const subtitle = isEntreprise
    ? freelancer?.title ?? ""
    : mission?.description ?? "";

  return (
    <article className="card application-item">
      <div className="application-item__head">
        <div>
          <h3 className="application-item__title">{title}</h3>
          {subtitle && <p className="application-item__subtitle">{subtitle}</p>}
        </div>
        <StatusBadge status={status} />
      </div>

      {/* En vue entreprise, on rappelle la mission concernée par la candidature */}
      {isEntreprise && mission && (
        <p className="application-item__meta">
          Mission&nbsp;: <strong>{mission.title}</strong>
          <br></br>
          Freelancer: <strong>{freelancer.name} - {freelancer.title} - {freelancer.skill}</strong>
        </p>
      )}

      {message && <p className="application-item__message">«&nbsp;{message}&nbsp;»</p>}

      <p className="application-item__date">
        Candidature envoyée le {formatDate(appliedAt)}
      </p>
    </article>
  );
}

export default ApplicationItem;
