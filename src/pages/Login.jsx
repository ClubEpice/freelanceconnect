// pages/Login.jsx – FreelanceConnect – EC02
// Fichier fourni. Ne pas modifier.
//
// Page de connexion publique. Aucun mécanisme d'authentification réel.
// Deux boutons permettent de se connecter en tant que freelance ou entreprise.
// Chaque bouton appelle login(role) depuis AuthContext, qui met à jour
// l'état utilisateur et redirige vers /dashboard.
//
// Le routing est intentionnellement minimal dans App.jsx.
// Les étudiants sont invités à compléter App.jsx pour mettre en place
// les routes protégées décrites dans l'énoncé.
//
// Le CSS et le JSX peuvent être librement modifiés pour améliorer le rendu.
// Seuls les appels login("freelance") et login("entreprise") doivent être conservés.

import logo from "../assets/logo.svg";
import { useAuth } from "../context/AuthContext.jsx";
import "./Login.css";

const IconUser = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
);

const IconBuilding = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="9" width="18" height="13" rx="2" />
    <path d="M3 9l9-6 9 6" />
    <rect x="9" y="14" width="3" height="3" rx="0.5" />
    <rect x="13" y="14" width="3" height="3" rx="0.5" />
  </svg>
);

export default function Login() {
  const { login } = useAuth();

  return (
    <main
      className="login-page"
      aria-label="Page de connexion FreelanceConnect"
    >
      <div className="login-card">
        <div className="login-logo">
          <img src={logo} alt="FreelanceConnect" className="login-logo-img" />
        </div>

        <div className="login-intro">
          <h1 className="login-title">Connexion</h1>
          <p className="login-subtitle">
            Choisissez votre profil pour accéder à votre tableau de bord.
          </p>
        </div>

        <div
          className="login-actions"
          role="group"
          aria-label="Sélection du profil"
        >
          <button
            className="login-btn login-btn--freelance"
            onClick={() => login("freelance")}
          >
            <div className="login-btn__content">
              <span className="login-btn__icon" aria-hidden="true">
                <IconUser />
              </span>
              <div className="login-btn__text">
                <span className="login-btn__label">Freelance</span>
                <span className="login-btn__hint">
                  Candidatures et missions disponibles
                </span>
              </div>
            </div>
            <span className="login-btn__arrow" aria-hidden="true">
              →
            </span>
          </button>

          <button
            className="login-btn login-btn--entreprise"
            onClick={() => login("entreprise")}
          >
            <div className="login-btn__content">
              <span className="login-btn__icon" aria-hidden="true">
                <IconBuilding />
              </span>
              <div className="login-btn__text">
                <span className="login-btn__label">Entreprise</span>
                <span className="login-btn__hint">
                  Offres publiées et candidatures reçues
                </span>
              </div>
            </div>
            <span className="login-btn__arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>

        <p className="login-notice">
          Environnement de test — aucune donnée réelle n'est utilisée.
        </p>

        <div className="login-starter-notice" role="note">
          <p className="login-starter-notice__title">
            Page starter — à embellir
          </p>
          <p className="login-starter-notice__body">
            Seule la logique de connexion est figée.
            <br />
            Le CSS et le JSX peuvent être librement modifiés.
          </p>
        </div>
      </div>
    </main>
  );
}
