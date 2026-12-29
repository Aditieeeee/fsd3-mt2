import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ItemList from '../components/ItemList.jsx';
import { getItems, deleteItem } from '../services/item.service.js';

const REPORT_TYPES = ['All', 'Lost', 'Found'];
const CATEGORIES = ['All', 'Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'];
const STATUS_OPTIONS = ['All', 'Open', 'Claimed', 'Returned'];

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [reportType, setReportType] = useState('All');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deletingId, setDeletingId] = useState('');

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getItems({ search, reportType, category, status });
      setItems(response.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load items.');
    } finally {
      setLoading(false);
    }
  }, [search, reportType, category, status]);

  useEffect(() => {
    const timer = setTimeout(() => { fetchItems(); }, 200);
    return () => clearTimeout(timer);
  }, [fetchItems]);

  const handleDelete = async (id, itemName) => {
    const confirmed = window.confirm(
      `Delete the report for "${itemName}"? This action cannot be undone.`
    );
    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError('');
      setSuccess('');
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
      setSuccess(`Deleted report for "${itemName}".`);
    } catch (err) {
      setError(err.message || 'Failed to delete item report.');
    } finally {
      setDeletingId('');
    }
  };

  const resetFilters = () => {
    setSearch('');
    setReportType('All');
    setCategory('All');
    setStatus('All');
  };

  const hasActiveFilters =
    search.trim() !== '' || reportType !== 'All' || category !== 'All' || status !== 'All';

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Browse Reported Items</h1>
          <p className="page-subtitle">
            Search by item name and filter by report type, category, or status.
          </p>
        </div>
        <div className="header-actions">
          {hasActiveFilters && (
            <button type="button" className="btn btn-secondary" onClick={resetFilters}>
              Clear Filters
            </button>
          )}
          <Link to="/report" className="btn btn-primary">+ Report Item</Link>
        </div>
      </div>

      <div className="card" style={{ padding: '1.15rem', marginBottom: '1.5rem' }}>
        <div className="toolbar" style={{ marginBottom: 0 }}>
          <div className="toolbar-field">
            <label htmlFor="search-items" className="toolbar-label">Search Item Name</label>
            <input
              id="search-items"
              type="search"
              className="form-control"
              placeholder="e.g. Calculator, ID Card, Wallet..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="toolbar-field">
            <label htmlFor="filter-type" className="toolbar-label">Report Type</label>
            <select
              id="filter-type"
              className="form-control"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              {REPORT_TYPES.map((type) => (
                <option key={type} value={type}>{type === 'All' ? 'All Types' : type}</option>
              ))}
            </select>
          </div>

          <div className="toolbar-field">
            <label htmlFor="filter-category" className="toolbar-label">Category</label>
            <select
              id="filter-category"
              className="form-control"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>
              ))}
            </select>
          </div>

          <div className="toolbar-field">
            <label htmlFor="filter-status" className="toolbar-label">Status</label>
            <select
              id="filter-status"
              className="form-control"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>{st === 'All' ? 'All Statuses' : st}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}
      {success && <div className="alert alert-success" role="status">{success}</div>}

      {loading ? (
        <div className="state-box">
          <div className="spinner" aria-hidden="true" />
          <p>Loading reported items...</p>
        </div>
      ) : (
        <>
          <p className="results-summary">
            Showing {items.length} {items.length === 1 ? 'report' : 'reports'}
          </p>
          <ItemList items={items} onDelete={handleDelete} deletingId={deletingId} />
        </>
      )}
    </section>
  );
}

export default BrowseItems;