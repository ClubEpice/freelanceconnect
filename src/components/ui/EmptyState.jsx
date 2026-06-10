// components/ui/EmptyState.jsx – FreelanceConnect – EC02
//
// Message affiché quand une liste est vide.
// `title` est obligatoire, `message` optionnel pour un complément d'explication.

import "./EmptyState.css";

export function EmptyState({ title, message }) {
  return (
    <div className="empty-state" role="status">
      <p className="empty-state__title">{title}</p>
      {message && <p className="empty-state__message">{message}</p>}
    </div>
  );
}

export default EmptyState;
