# FreelanceConnect — Starter EC02

Dépôt de démarrage pour l'épreuve EC02 — Conception d'interfaces avec Framework.

Ce starter fournit la base technique du projet FreelanceConnect : mise en page, navigation, authentification simulée et données de test. Il permet de commencer à développer immédiatement sans perdre de temps sur la configuration de l'environnement.

## Structure des fichiers fournis


| Fichier               | Emplacement cible                           | Modifier ? |
| --------------------- | ------------------------------------------- | ---------- |
| `mockData.js`         | `src/mockData.js`                           | Oui        |
| `auth.js`             | `src/auth.js`                               | Non        |
| `theme.css`           | `src/theme.css`                             | Oui        |
| `index.css`           | `src/index.css`                             | Oui        |
| `AuthContext.jsx`     | `src/context/AuthContext.jsx`               | Librement  |
| `RequireAuth.jsx`     | `src/components/layout/RequireAuth.jsx`     | Oui        |
| `Sidebar.jsx`         | `src/components/layout/Sidebar.jsx`         | Librement  |
| `Sidebar.css`         | `src/components/layout/Sidebar.css`         | Librement  |
| `Header.jsx`          | `src/components/layout/Header.jsx`          | Oui        |
| `Header.css`          | `src/components/layout/Header.css`          | Oui        |
| `DashboardLayout.jsx` | `src/components/layout/DashboardLayout.jsx` | Oui        |
| `Login.jsx`           | `src/pages/Login.jsx`                       | Librement  |
| `Login.css`           | `src/pages/Login.css`                       | Librement  |
| `App.jsx`             | `src/App.jsx`                               | Oui        |
| `main.jsx`            | `src/main.jsx`                              | Non        |
| `logo.svg`            | `src/assets/logo.svg`                       | Non        |


### 4. Lancer le projet

```bash
npm run dev
```

La page de connexion s'affiche sur `http://localhost:5173`.

---

## Ce que fait ce starter

### Authentification simulée

Deux boutons sur la page `/login` permettent de se connecter en tant que freelance ou entreprise. Il n'y a pas de véritable mécanisme d'authentification : un clic appelle `login(role)` depuis `AuthContext`, qui récupère l'utilisateur correspondant dans `mockData.js` et redirige vers `/dashboard`.

La déconnexion depuis la Sidebar vide l'état utilisateur et renvoie vers `/login`.

Pour changer de profil, déconnectez-vous puis choisissez l'autre profil sur la page de connexion.

### Fichiers fournis — rôle de chacun

`mockData.js` contient toutes les données simulées : freelancers, companies, missions, applications, users. Ces données sont prêtes à l'emploi. Les clés sont en anglais, les valeurs affichées en français.

`auth.js` expose `getUserByRole(role)`, utilisé par `AuthContext` pour récupérer l'objet utilisateur complet depuis `mockData.js`.

`AuthContext.jsx` expose via `useAuth()` trois éléments : `user` (l'utilisateur connecté), `login(role)` (connexion) et `logout()` (déconnexion).

`RequireAuth.jsx` est un composant garde-route : il redirige vers `/login` si aucun utilisateur n'est connecté. Il s'utilise en wrapper dans `App.jsx` autour des routes protégées.

`DashboardLayout.jsx` est le layout parent commun à toutes les pages authentifiées. Il assemble la Sidebar, le Header et la zone de contenu via `<Outlet />`. Il gère aussi la navigation mobile en bas d'écran.

`Sidebar.jsx` est le menu de navigation latéral. Il adapte ses entrées selon le profil connecté (`user.role`). Il se réduit à des icônes en mode tablette et disparaît en mode mobile.

`Header.jsx` affiche le titre de la page courante (dérivé automatiquement de l'URL) et les informations de l'utilisateur connecté.

`App.jsx` est le point de départ du routing. Il contient uniquement la route `/login` et un commentaire indiquant la structure cible à atteindre. C'est le fichier principal à compléter.

`theme.css` définit les variables CSS globales : couleurs, typographie, espacements, points de rupture. Ne pas modifier.

`index.css` définit le layout global, les classes utilitaires (`.card`, `.btn`, `.grid-cards`) et les media queries. Peut être modifié.

---

## Ce qui reste à produire

Voici les éléments que vous devez créer pour compléter le projet.

`src/App.jsx` — compléter le routing avec les routes protégées en utilisant `RequireAuth` et `DashboardLayout`.

`src/hooks/useApplications.js` — hook retournant les candidatures du freelance connecté, enrichies avec les données de mission.

`src/hooks/useOffers.js` — hook retournant les offres et candidatures reçues de l'entreprise connectée.

`src/components/ui/StatusBadge.jsx` — badge visuel pour les statuts (`en attente`, `acceptée`, `refusée`).

`src/components/ui/EmptyState.jsx` — message affiché quand une liste est vide.

`src/components/ApplicationItem.jsx` — composant réutilisable affichant une candidature, avec une prop `variant` adaptant le rendu selon le profil.

`src/pages/freelance/Dashboard.jsx` — tableau de bord du profil freelance.

`src/pages/entreprise/Dashboard.jsx` — tableau de bord du profil entreprise.

`src/pages/freelance/MyApplications.jsx` — liste des candidatures du freelance connecté.

`src/pages/entreprise/ReceivedApplications.jsx` — liste des candidatures reçues par l'entreprise.

`README.md` — à rédiger en fin d'épreuve : architecture, structure des dossiers, routing, commandes de lancement.

---

## Points de rupture

Définis dans `theme.css` et appliqués dans `index.css` :


| Contexte | Plage       | Comportement                                          |
| -------- | ----------- | ----------------------------------------------------- |
| Mobile   | < 748 px    | Sidebar masquée, navigation en barre fixe bas d'écran |
| Tablette | 748–1023 px | Sidebar réduite à des icônes                          |
| Desktop  | ≥ 1024 px   | Sidebar complète avec labels                          |


---

## Convention de nommage

Tout le code technique est en anglais : composants, hooks, variables, props, noms de fichiers, routes. Le contenu affiché dans l'interface et les valeurs dans `mockData.js` restent en français.

```js
// Exemple dans mockData.js
{ id: "a1", status: "en attente", message: "Je suis disponible immédiatement." }
//           ^^^^^^ clé anglaise   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ valeur française
```

---

## Structure de dossiers recommandée

```
src/
├── assets/
│   └── logo.svg
├── components/
│   ├── layout/
│   │   ├── DashboardLayout.jsx
│   │   ├── Header.jsx + Header.css
│   │   ├── RequireAuth.jsx
│   │   └── Sidebar.jsx + Sidebar.css
│   └── ui/
│       ├── StatusBadge.jsx
│       └── EmptyState.jsx
├── context/
│   └── AuthContext.jsx
├── hooks/
│   ├── useApplications.js
│   └── useOffers.js
├── pages/
│   ├── Login.jsx + Login.css
│   ├── freelance/
│   │   ├── Dashboard.jsx
│   │   └── MyApplications.jsx
│   └── entreprise/
│       ├── Dashboard.jsx
│       └── ReceivedApplications.jsx
├── App.jsx
├── auth.js
├── index.css
├── main.jsx
├── mockData.js
└── theme.css
```

---

## Routing cible

```
/login                       Page publique (fournie)

Routes protégées (RequireAuth) :
  DashboardLayout
    /dashboard               Rendu conditionnel selon le profil
    /my-applications         Profil freelance
    /received-applications   Profil entreprise
    /*                       Redirection vers /dashboard
```

Voir l'annexe de l'énoncé pour la cheat sheet React Router v6 et les liens vers la documentation officielle.

## Réalisations

- Routing des pages :
```
<Route element={<RequireAuth><DashboardLayout /></RequireAuth>}>
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/my-applications" element={<MyApplications />} />
<Route path="/received-applications" element={<ReceivedApplications />} />
<Route path="/*" element={<Navigate to="/dashboard" replace />} />
</Route>
</Routes>
</AuthProvider>
```

- Vue freelanceur pour afficher les candidatures et leur statut (voir MyApplication.jsx)
- Vue entreprise pour afficher les candidatures à chaque mission (voir ReceivedApplication.jsx)
- Dashboard avec une vue différente pour le freelanceur et l'entreprise avec une stats des candidatures envoyées / reçus au total/en attente/acceptés, et les 3 dernières candidatures envoyées / reçues)
- Hooks useApplications et useOffer (voir useApplications.js et useOffer.js)
- Composant ApplicationItem (voir ApplicationItem.jsx et ApplicationItem.css)
- Composants UI EmptyState (voir EmptyState.jx et EmptyState.css)

Non fait ou en cours
- Composant StatusBadge (voir StatusBadge.jsx et StatusBagde.css), en partie réalisé
-  Implémentation dans les pages des hooks et des composants écrit en entier dans les pages, à remplacer en important les composants et hooks
- Réalisation du responsive dans le theme.css avec @Media
- Implémentation de la route missions pour afficher l'ensemble des missions proposées avec le nombre total/ouvertes/fermées, pour pouvoir les consulter facilement et rapidement avec un filtrage pour y postuler
- Implémentation de la route profile pour afficher les infos publiques du freelanceur, utile pour changer son nom, son titre, ses compétences et sa disponibilité
-  Implémentation de la route post-mission pour afficher un formulaire à l'entreprise pour qu'elle puisse proposer des missions plus facilement