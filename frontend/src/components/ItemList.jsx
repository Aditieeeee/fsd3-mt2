import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';

const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

function ItemList({ items, onDelete, deletingId }) {
  if (!items || items.length === 0) {
    return (
      <div className="state-box">
        <h3>No matching item reports</h3>
        <p>Try adjusting your search or filters, or submit a new campus report.</p>
        <Link to="/report" className="btn btn-primary">Report an Item</Link>
      </div>
    );
  }

  return (
    <div className="items-grid">
      {items.map((item) => (
        <article key={item._id} className="card card-interactive item-card">
          <div className="item-card-top">
            <div className="badge-group">
              <StatusBadge value={item.reportType} variant="type" />
              <span className="badge badge-neutral">{item.category}</span>
            </div>
            <StatusBadge value={item.status} variant="status" />
          </div>

          <h2 className="item-title">{item.itemName}</h2>
          <p className="item-description">{item.description}</p>

          <div className="item-meta">
            <div className="item-meta-row">
              <span className="item-meta-label">Location</span>
              <span className="item-meta-value">{item.location}</span>
            </div>
            <div className="item-meta-row">
              <span className="item-meta-label">Reported on</span>
              <span className="item-meta-value">{formatDate(item.reportDate)}</span>
            </div>
            <div className="item-meta-row">
              <span className="item-meta-label">By</span>
              <span className="item-meta-value">
                {item.studentName} ({item.rollNumber})
              </span>
            </div>
          </div>

          <div className="item-card-actions">
            <Link to={`/items/${item._id}`} className="btn btn-secondary btn-sm">
              View Details
            </Link>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(item._id, item.itemName)}
              disabled={deletingId === item._id}
            >
              {deletingId === item._id ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;