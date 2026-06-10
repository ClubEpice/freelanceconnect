import "./StatusBadge.css"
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