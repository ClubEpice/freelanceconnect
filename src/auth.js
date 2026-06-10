// auth.js – FreelanceConnect – EC02
// Fichier fourni. Ne pas modifier.
//
// Expose getUserByRole(role) utilisé par AuthContext pour connecter un utilisateur.
//
// Utilisation depuis AuthContext uniquement :
//   import { getUserByRole } from "../auth.js";
//   const user = getUserByRole("freelance"); // ou "entreprise"

import { companies, freelancers, users } from "./mockData.js";

/**
 * Retourne un objet utilisateur complet selon le rôle demandé.
 * L'objet retourné contient :
 *   - id          : identifiant utilisateur
 *   - role        : "freelance" ou "entreprise"
 *   - displayName : nom affiché dans l'interface
 *   - data        : objet complet depuis mockData (freelancers ou companies)
 *
 * @param {"freelance"|"entreprise"} role
 * @returns {object|null}
 */
export function getUserByRole(role) {
  const userEntry = users.find((u) => u.role === role) ?? null;
  if (!userEntry) return null;

  if (role === "freelance") {
    const data =
      freelancers.find((f) => f.id === userEntry.freelancerId) ?? null;
    return data
      ? { id: userEntry.id, role, displayName: userEntry.displayName, data }
      : null;
  }

  if (role === "entreprise") {
    const data = companies.find((c) => c.id === userEntry.companyId) ?? null;
    return data
      ? { id: userEntry.id, role, displayName: userEntry.displayName, data }
      : null;
  }

  return null;
}
