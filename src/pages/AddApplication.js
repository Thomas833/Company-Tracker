import { useState } from 'react';
import '../styles/AddApplication.css';

function AddApplication() {
  const [formData, setFormData] = useState({
    company_name: '',
    position_title: '',
    date_applied: new Date().toISOString().split('T')[0],
    status: 'applied',
    notes: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  // Validate all required fields
  if (!formData.company_name.trim()) {
    setMessage('Company name is required!');
    return;
  }
  if (!formData.position_title.trim()) {
    setMessage('Position title is required!');
    return;
  }
  if (!formData.date_applied.trim()) {
    setMessage('Date applied is required!');
    return;
  }
  if (!formData.status.trim()) {
    setMessage('Status is required!');
    return;
  }

  console.log('Form submitted:', formData);
  setMessage('Application added successfully! ✓');
  
  // Clear form
  setFormData({
    company_name: '',
    position_title: '',
    date_applied: new Date().toISOString().split('T')[0],
    status: 'applied',
    notes: ''
  });

  setTimeout(() => setMessage(''), 3000);
};

  return (
    <div className="add-application">
      <h1>Add Application</h1>

      {message && <div className="message">{message}</div>}

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label>Company Name *</label>
          <input
            type="text"
            name="company_name"
            placeholder="e.g., Google, Microsoft"
            value={formData.company_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Position Title</label>
          <input
            type="text"
            name="position_title"
            placeholder="e.g., Software Engineer"
            value={formData.position_title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Date Applied</label>
          <input
            type="date"
            name="date_applied"
            value={formData.date_applied}
            required
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange} required>
            <option value="applied">Applied</option>
            <option value="interviewing">Interviewing</option>
            <option value="rejected">Rejected</option>
            <option value="offer">Offer</option>
          </select>
        </div>

        <div className="form-group">
          <label>Notes</label>
          <textarea
            name="notes"
            placeholder="Any notes about this application..."
            value={formData.notes}
            onChange={handleChange}
            rows="4"
          />
        </div>

        <button type="submit" className="submit-btn">Add Application</button>
      </form>
    </div>
  );
}

export default AddApplication;