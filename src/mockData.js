// mockData.js – FreelanceConnect – EC02
// Fichier fourni. Ne pas modifier.
//
// Convention de nommage :
// Les identifiants, clés et noms de variables sont en anglais (ex: freelancerId, status, appliedAt).
// Le contenu affiché dans l'interface reste en français (ex: "Développeuse React", "en attente").
//
// Exemple :
//   { id: "a1", status: "en attente", message: "Je suis disponible immédiatement." }
//              ^^^^^^ clé en anglais   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ valeur en français

export const freelancers = [
  {
    id: "f1",
    name: "Camille Dupont",
    title: "Développeuse React",
    skills: ["React", "TypeScript", "Node.js"],
    availability: "Disponible",
    rate: 550,
  },
  {
    id: "f2",
    name: "Lucas Martin",
    title: "Designer UX/UI",
    skills: ["Figma", "CSS", "Accessibilité"],
    availability: "Disponible sous 2 semaines",
    rate: 480,
  },
  {
    id: "f3",
    name: "Sofia El Amrani",
    title: "Développeuse Full Stack",
    skills: ["Vue.js", "Python", "PostgreSQL"],
    availability: "Non disponible",
    rate: 600,
  },
];

export const companies = [
  {
    id: "c1",
    name: "Agence Lumière",
    sector: "Communication",
    size: "PME",
  },
  {
    id: "c2",
    name: "TechCorp Solutions",
    sector: "Informatique",
    size: "ETI",
  },
];

export const missions = [
  {
    id: "m1",
    companyId: "c1",
    title: "Refonte du site vitrine",
    description: "Refonte complète du site institutionnel en React.",
    skills: ["React", "CSS", "Accessibilité"],
    duration: "3 mois",
    rate: 500,
    status: "ouverte",
    postedAt: "2026-05-10",
  },
  {
    id: "m2",
    companyId: "c1",
    title: "Intégration d'une API de paiement",
    description: "Intégration Stripe sur une application e-commerce existante.",
    skills: ["Node.js", "Stripe", "REST"],
    duration: "1 mois",
    rate: 600,
    status: "ouverte",
    postedAt: "2026-05-20",
  },
  {
    id: "m3",
    companyId: "c2",
    title: "Développement d'un tableau de bord analytics",
    description:
      "Création d'un dashboard de visualisation de données en Vue.js.",
    skills: ["Vue.js", "D3.js", "PostgreSQL"],
    duration: "2 mois",
    rate: 580,
    status: "fermée",
    postedAt: "2026-04-15",
  },
];

export const applications = [
  {
    id: "a1",
    missionId: "m1",
    freelancerId: "f1",
    status: "en attente",
    appliedAt: "2026-05-12",
    message:
      "Je suis très intéressée par cette mission et disponible immédiatement.",
  },
  {
    id: "a2",
    missionId: "m2",
    freelancerId: "f1",
    status: "acceptée",
    appliedAt: "2026-05-22",
    message: "J'ai déjà intégré Stripe sur plusieurs projets similaires.",
  },
  {
    id: "a3",
    missionId: "m3",
    freelancerId: "f2",
    status: "refusée",
    appliedAt: "2026-04-18",
    message:
      "Je maîtrise Vue.js et D3.js et serais ravi de rejoindre votre équipe.",
  },
  {
    id: "a4",
    missionId: "m1",
    freelancerId: "f2",
    status: "en attente",
    appliedAt: "2026-05-15",
    message: "Cette mission correspond parfaitement à mon profil.",
  },
];

export const users = [
  {
    id: "u1",
    role: "freelance",
    freelancerId: "f1",
    email: "camille.dupont@example.com",
    displayName: "Camille Dupont",
  },
  {
    id: "u2",
    role: "entreprise",
    companyId: "c1",
    email: "contact@agence-lumiere.fr",
    displayName: "Agence Lumière",
  },
];

export default { freelancers, companies, missions, applications, users };
