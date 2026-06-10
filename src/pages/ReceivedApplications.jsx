// pages/ReceivedApplications.jsx – FreelanceConnect – EC02
//
// Liste des candidatures reçues par l'entreprise connectée (profil "entreprise"),
// regroupées par offre. Rendue dans DashboardLayout via <Outlet />.

import { useOffers } from "../hooks/useOffers.js";
import { ApplicationItem } from "../components/ApplicationItem.jsx";
import "./ReceivedApplications.css";

export default function ReceivedApplications() {
  const { offers, receivedApplications } = useOffers();

  if (receivedApplications.length === 0) {
    return (
      <div className="empty-state" role="status">
      <p className="empty-state__title">Aucune candidature reçue</p>
      <p className="empty-state__message">Vos offres n'ont pas encore reçu de candidature.</p>
    </div>
    );
  }

  // On ne montre que les offres ayant au moins une candidature.
  const offersWithApplications = offers
    .map((offer) => ({
      offer,
      applications: receivedApplications.filter(
        (application) => application.missionId === offer.id,
      ),
    }))
    .filter((group) => group.applications.length > 0);

  return (
    <section className="received-page">
      <p className="received-page__count">
        {receivedApplications.length} candidature
        {receivedApplications.length > 1 ? "s" : ""} reçue
        {receivedApplications.length > 1 ? "s" : ""}
      </p>

      {offersWithApplications.map(({ offer, applications }) => (
        <div key={offer.id} className="received-group">
          <h2 className="received-group__title">{offer.title}</h2>
          <div className="received-group__list">
            {applications.map((application) => (
            <article className="card application-item">
              <p className="application-item__meta">
          Mission&nbsp;: <strong>{application.mission.title}</strong>
        </p>
            <p className="application-item__message">«&nbsp;{application.message}&nbsp;»</p>
            </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
