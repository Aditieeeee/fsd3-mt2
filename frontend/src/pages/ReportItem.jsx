import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import ItemForm from '../components/ItemForm.jsx';
import { createItem } from '../services/item.service.js';

function ReportItem() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async (formData) => {
    try {
      setSubmitting(true);
      setError('');
      const response = await createItem(formData);
      navigate(`/items/${response.data._id}`, {
        state: { message: 'Item report submitted successfully!' },
      });
    } catch (err) {
      setError(err.message || 'Could not submit item report. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <Link to="/items" className="back-link">&larr; Back to Browse Items</Link>

      <div className="page-header">
        <div>
          <h1 className="page-title">Report a Lost or Found Item</h1>
          <p className="page-subtitle">
            Provide clear details so fellow students can quickly identify and return the item.
          </p>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert" style={{ maxWidth: '780px' }}>
          {error}
        </div>
      )}

      <ItemForm
        onSubmit={handleCreate}
        onCancel={() => navigate('/items')}
        submitLabel="Submit Report"
        isSubmitting={submitting}
      />
    </section>
  );
}

export default ReportItem;