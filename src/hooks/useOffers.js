// Retourne les offres (missions) publiées par l'entreprise connectée ainsi que
// les candidatures reçues sur ces missions, enrichies avec la mission et le
// freelance concernés. Destiné au profil "entreprise".
//   const { offers, receivedApplications } = useOffers();
//   // offers: [{ ...mission }]
//   // receivedApplications: [{ ...application, mission, freelancer }]

import { useMemo } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { applications, freelancers, missions } from "../mockData.js";

export function useOffers() {
  const { user } = useAuth();
  const companyId = user?.data?.id ?? null;

  return useMemo(() => {
    if (!companyId) {
      return { offers: [], receivedApplications: [] };
    }

    const offers = missions.filter(
      (mission) => mission.companyId === companyId,
    );
    const offerIds = new Set(offers.map((mission) => mission.id));

    const receivedApplications = applications
      .filter((application) => offerIds.has(application.missionId))
      .map((application) => ({
        ...application,
        mission:
          missions.find((mission) => mission.id === application.missionId) ??
          null,
        freelancer:
          freelancers.find(
            (freelancer) => freelancer.id === application.freelancerId,
          ) ?? null,
      }));

    return { offers, receivedApplications };
  }, [companyId]);
}

export default useOffers;
