import { Link } from 'react-router-dom';
export default function RemedyCard({ remedy, goals, onCompare, onRemove, compareDisabled, compareLabel, compareFull }) {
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
            disabled={compareDisabled} aria-describedby={compareFull ? `rr-compare-limit-${remedy.id}` : undefined}>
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
      {compareFull && <p id={`rr-compare-limit-${remedy.id}`}>
        Compare tray full (4/4). <Link to="/compare">Remove an item</Link> to add another.
      </p>}
    </article>
  );
}
