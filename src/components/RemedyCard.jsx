import { Link } from 'react-router-dom';
export default function RemedyCard({ remedy, goals, onCompare, onRemove, compareDisabled, compareLabel }) {
  const names = remedy.goalIds.map((id) => goals.find((goal) => goal.id === id)?.name).filter(Boolean);
  return (
    <article className="rr-remedy-card">
      <div>
        <h3>{remedy.name}</h3>
        <p>{names.join(' · ')}</p>
      </div>
      <div className="rr-remedy-actions">
        <Link className="button button-secondary" to={`/remedies/${encodeURIComponent(remedy.id)}`}>View details</Link>
        {onCompare && (
          <button type="button" className="button button-secondary" onClick={() => onCompare(remedy.id)}
            disabled={compareDisabled}>
            {compareLabel || 'Compare'}
          </button>
        )}
        {onRemove && (
          <button
            type="button"
            className="button button-secondary"
            onClick={() => onRemove(remedy.id)}
            aria-label={`Remove ${remedy.name} from compare`}
          >
            Remove
          </button>
        )}
      </div>
    </article>
  );
}
