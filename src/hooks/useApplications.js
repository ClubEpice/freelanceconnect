// hooks/useApplications.js – FreelanceConnect – EC02
//
// Retourne les candidatures du freelance connecté, enrichies avec la mission
// correspondante. Destiné au profil "freelance".
//
//   const applications = useApplications();
//   // [{ ...application, mission: { ...mission } | null }]

import { useMemo } from "react";
import { useAuth } from "../context/AuthContext.jsx";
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

export default useApplications;
