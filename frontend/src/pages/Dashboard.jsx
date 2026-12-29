import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service.js';
import StatusBadge from '../components/StatusBadge.jsx';

const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getDashboardStats();
      setStats(response.data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Campus Lost &amp; Found</h1>
          <p className="page-subtitle">
            Track reported lost and found items across campus, monitor open cases,
            and update items when returned to their owners.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/items" className="btn btn-secondary">Browse Items</Link>
          <Link to="/report" className="btn btn-primary">+ Report Item</Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}{' '}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ marginLeft: '0.75rem' }}
            onClick={fetchStats}
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="state-box">
          <div className="spinner" aria-hidden="true" />
          <p>Loading dashboard statistics...</p>
        </div>
      ) : (
        stats && (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-label">Total Reports</span>
                <span className="stat-value">{stats.totalItems}</span>
                <span className="stat-note">All campus submissions</span>
              </div>
              <div className="stat-card">
                <span className="stat-label">Lost Items</span>
                <span className="stat-value lost">{stats.totalLost}</span>
                <span className="stat-note">Reported missing</span>
              </div>
              <div className="stat-card">
                <span className="stat-label">Found Items</span>
                <span className="stat-value found">{stats.totalFound}</span>
                <span className="stat-note">Reported found</span>
              </div>
              <div className="stat-card">
                <span className="stat-label">Open Reports</span>
                <span className="stat-value open">{stats.totalOpen}</span>
                <span className="stat-note">
                  {stats.totalClaimed > 0
                    ? `${stats.totalClaimed} currently claimed`
                    : 'Awaiting claim'}
                </span>
              </div>
              <div className="stat-card">
                <span className="stat-label">Returned Items</span>
                <span className="stat-value returned">{stats.totalReturned}</span>
                <span className="stat-note">Reunited with owners</span>
              </div>
            </div>

            <div className="card">
              <div className="section-header">
                <h2 className="section-title">Recent Reports</h2>
                <Link to="/items" className="text-link">View all items &rarr;</Link>
              </div>

              {!stats.recentItems || stats.recentItems.length === 0 ? (
                <div className="state-box" style={{ borderStyle: 'solid' }}>
                  <h3>No reports yet</h3>
                  <p>Start by reporting a lost or found item on campus.</p>
                  <Link to="/report" className="btn btn-primary btn-sm">
                    Create First Report
                  </Link>
                </div>
              ) : (
                <div className="table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Item</th>
                        <th>Type</th>
                        <th>Category</th>
                        <th>Location</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recentItems.map((item) => (
                        <tr key={item._id}>
                          <td style={{ fontWeight: 600 }}>{item.itemName}</td>
                          <td><StatusBadge value={item.reportType} variant="type" /></td>
                          <td>{item.category}</td>
                          <td>{item.location}</td>
                          <td>{formatDate(item.reportDate)}</td>
                          <td><StatusBadge value={item.status} variant="status" /></td>
                          <td style={{ textAlign: 'right' }}>
                            <Link to={`/items/${item._id}`} className="text-link">Details</Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )
      )}
    </section>
  );
}

export default Dashboard;