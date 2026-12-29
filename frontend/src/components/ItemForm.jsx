import { useState } from 'react';

const REPORT_TYPES = ['Lost', 'Found'];
const CATEGORIES = ['Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'];

const getTodayInputValue = () => new Date().toISOString().split('T')[0];

const buildInitialValues = (initialData) => ({
  itemName: initialData?.itemName || '',
  description: initialData?.description || '',
  reportType: initialData?.reportType || 'Lost',
  category: initialData?.category || 'Electronics',
  location: initialData?.location || '',
  reportDate: initialData?.reportDate
    ? new Date(initialData.reportDate).toISOString().split('T')[0]
    : getTodayInputValue(),
  studentName: initialData?.studentName || '',
  rollNumber: initialData?.rollNumber || '',
  contactEmail: initialData?.contactEmail || '',
});

function ItemForm({
  initialData = null,
  onSubmit,
  onCancel,
  submitLabel = 'Submit Report',
  isSubmitting = false,
}) {
  const [formData, setFormData] = useState(() => buildInitialValues(initialData));
  const [validationError, setValidationError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = {
      ...formData,
      itemName: formData.itemName.trim(),
      description: formData.description.trim(),
      location: formData.location.trim(),
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      contactEmail: formData.contactEmail.trim(),
    };

    if (
      !trimmed.itemName ||
      !trimmed.description ||
      !trimmed.location ||
      !trimmed.reportDate ||
      !trimmed.studentName ||
      !trimmed.rollNumber ||
      !trimmed.contactEmail
    ) {
      setValidationError('Please fill in all required fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.contactEmail)) {
      setValidationError('Please enter a valid contact email address.');
      return;
    }

    await onSubmit(trimmed);
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      {validationError && (
        <div className="alert alert-error" role="alert">
          {validationError}
        </div>
      )}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="itemName" className="form-label">
            Item Name<span className="required-star">*</span>
          </label>
          <input
            id="itemName"
            name="itemName"
            type="text"
            className="form-control"
            placeholder="e.g. Black Sony Headphones"
            value={formData.itemName}
            onChange={handleChange}
            maxLength={120}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reportType" className="form-label">
            Report Type<span className="required-star">*</span>
          </label>
          <select
            id="reportType"
            name="reportType"
            className="form-control"
            value={formData.reportType}
            onChange={handleChange}
            required
          >
            {REPORT_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Category<span className="required-star">*</span>
          </label>
          <select
            id="category"
            name="category"
            className="form-control"
            value={formData.category}
            onChange={handleChange}
            required
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="reportDate" className="form-label">
            Date Lost / Found<span className="required-star">*</span>
          </label>
          <input
            id="reportDate"
            name="reportDate"
            type="date"
            className="form-control"
            value={formData.reportDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group full">
          <label htmlFor="location" className="form-label">
            Campus Location<span className="required-star">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            className="form-control"
            placeholder="e.g. Central Library, 2nd Floor Reading Room"
            value={formData.location}
            onChange={handleChange}
            maxLength={200}
            required
          />
        </div>

        <div className="form-group full">
          <label htmlFor="description" className="form-label">
            Description<span className="required-star">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            className="form-control"
            placeholder="Color, brand, identifying marks, or where the item can be collected..."
            value={formData.description}
            onChange={handleChange}
            maxLength={1000}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentName" className="form-label">
            Student Name<span className="required-star">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            className="form-control"
            placeholder="e.g. Aarav Sharma"
            value={formData.studentName}
            onChange={handleChange}
            maxLength={100}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber" className="form-label">
            Roll Number<span className="required-star">*</span>
          </label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            className="form-control"
            placeholder="e.g. 22CS104"
            value={formData.rollNumber}
            onChange={handleChange}
            maxLength={50}
            required
          />
        </div>

        <div className="form-group full">
          <label htmlFor="contactEmail" className="form-label">
            Contact Email<span className="required-star">*</span>
          </label>
          <input
            id="contactEmail"
            name="contactEmail"
            type="email"
            className="form-control"
            placeholder="student@campus.edu"
            value={formData.contactEmail}
            onChange={handleChange}
            required
          />
          {!initialData && (
            <span className="form-hint">
              New reports are automatically created with status Open.
            </span>
          )}
        </div>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </button>
        )}
        <button type="submit" id="submit-item-btn" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ItemForm;