import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge.jsx';
import ItemForm from '../components/ItemForm.jsx';
import { getItemById, updateItem, deleteItem } from '../services/item.service.js';

const STATUS_OPTIONS = ['Open', 'Claimed', 'Returned'];

const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

const formatTimestamp = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState(location.state?.message || '');
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadItem = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getItemById(id);
      setItem(response.data);
    } catch (err) {
      setError(err.message || 'Could not load item details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadItem();
  }, [loadItem]);

  const handleStatusChange = async (newStatus) => {
    if (!item || item.status === newStatus) return;
    try {
      setUpdatingStatus(true);
      setError('');
      setFeedback('');
      const response = await updateItem(id, { status: newStatus });
      setItem(response.data);
      setFeedback(`Status updated to ${newStatus}.`);
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleEditSubmit = async (updatedFields) => {
    try {
      setSavingEdit(true);
      setError('');
      setFeedback('');
      const response = await updateItem(id, updatedFields);
      setItem(response.data);
      setIsEditing(false);
      setFeedback('Item details updated successfully.');
    } catch (err) {
      setError(err.message || 'Failed to update item details.');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDelete = async () => {
    if (!item) return;
    const confirmed = window.confirm(
      `Delete the report for "${item.itemName}"? This action cannot be undone.`
    );
    if (!confirmed) return;

    try {
      setDeleting(true);
      setError('');
      await deleteItem(id);
      navigate('/items');
    } catch (err) {
      setError(err.message || 'Failed to delete item report.');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner" aria-hidden="true" />
        <p>Loading item details...</p>
      </div>
    );
  }

  if (error && !item) {
    return (
      <section>
        <Link to="/items" className="back-link">&larr; Back to Browse Items</Link>
        <div className="alert alert-error" role="alert">{error}</div>
      </section>
    );
  }

  return (
    <section>
      <Link to="/items" className="back-link">&larr; Back to Browse Items</Link>

      {error && <div className="alert alert-error" role="alert">{error}</div>}
      {feedback && <div className="alert alert-success" role="status">{feedback}</div>}

      {isEditing ? (
        <>
          <div className="page-header">
            <div>
              <h1 className="page-title">Edit Item Report</h1>
              <p className="page-subtitle">
                Update the details for &ldquo;{item.itemName}&rdquo;.
              </p>
            </div>
          </div>
          <ItemForm
            initialData={item}
            onSubmit={handleEditSubmit}
            onCancel={() => setIsEditing(false)}
            submitLabel="Save Changes"
            isSubmitting={savingEdit}
          />
        </>
      ) : (
        <div className="details-layout">
          <div className="card">
            <div className="badge-group" style={{ marginBottom: '0.85rem' }}>
              <StatusBadge value={item.reportType} variant="type" />
              <span className="badge badge-neutral">{item.category}</span>
              <StatusBadge value={item.status} variant="status" />
            </div>

            <h1 className="page-title">{item.itemName}</h1>
            <p className="detail-description">{item.description}</p>

            <div className="details-grid">
              <div>
                <div className="detail-field-label">Campus Location</div>
                <div className="detail-field-value">{item.location}</div>
              </div>
              <div>
                <div className="detail-field-label">Report Date</div>
                <div className="detail-field-value">{formatDate(item.reportDate)}</div>
              </div>
              <div>
                <div className="detail-field-label">Reported By</div>
                <div className="detail-field-value">{item.studentName}</div>
              </div>
              <div>
                <div className="detail-field-label">Roll Number</div>
                <div className="detail-field-value">{item.rollNumber}</div>
              </div>
              <div>
                <div className="detail-field-label">Contact Email</div>
                <div className="detail-field-value">
                  <a href={`mailto:${item.contactEmail}`} className="text-link">
                    {item.contactEmail}
                  </a>
                </div>
              </div>
              <div>
                <div className="detail-field-label">Last Updated</div>
                <div className="detail-field-value">{formatTimestamp(item.updatedAt)}</div>
              </div>
              <div>
                <div className="detail-field-label">Created At</div>
                <div className="detail-field-value">{formatTimestamp(item.createdAt)}</div>
              </div>
              <div>
                <div className="detail-field-label">Report ID</div>
                <div
                  className="detail-field-value"
                  style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}
                >
                  {item._id}
                </div>
              </div>
            </div>
          </div>

          <aside className="card status-panel">
            <div>
              <h2 className="section-title">Manage Status</h2>
              <p className="stat-note" style={{ marginTop: '0.25rem' }}>
                Update this item when it is claimed or returned to its owner.
              </p>
            </div>

            <div className="status-buttons">
              {STATUS_OPTIONS.map((statusOption) => {
                const isActive = item.status === statusOption;
                return (
                  <button
                    key={statusOption}
                    type="button"
                    id={`status-btn-${statusOption.toLowerCase()}`}
                    className={`btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
                    disabled={isActive || updatingStatus}
                    onClick={() => handleStatusChange(statusOption)}
                  >
                    {isActive ? `Current: ${statusOption}` : `Mark as ${statusOption}`}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                borderTop: '1px solid var(--border)',
                paddingTop: '1rem',
                display: 'grid',
                gap: '0.55rem',
              }}
            >
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => { setFeedback(''); setIsEditing(true); }}
              >
                Edit Report Details
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Report'}
              </button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export default ItemDetails;