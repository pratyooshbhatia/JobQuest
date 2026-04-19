import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { addJob } from '../services/jobService';
import { ArrowLeft } from 'lucide-react';

export default function AddJob() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    status: 'Applied',
    notes: ''
  });

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setLoading(true);
      await addJob(formData, currentUser.uid);
      navigate('/');
    } catch (error) {
      alert('Failed to add job application');
      setLoading(false);
    }
  }

  function handleChange(e) {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }

  return (
    <div className="app-container" style={{ maxWidth: '600px' }}>
      <div style={{ marginBottom: '24px' }}>
        <Link to="/" className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>
      </div>

      <div className="glass-panel" style={{ padding: '32px' }}>
        <h2 style={{ marginBottom: '24px' }}>Add New Application</h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label>Company Name</label>
            <input 
              type="text" 
              name="company" 
              required 
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g. Google, Stripe"
            />
          </div>

          <div>
            <label>Role</label>
            <input 
              type="text" 
              name="role" 
              required 
              value={formData.role}
              onChange={handleChange}
              placeholder="e.g. Frontend Engineer"
            />
          </div>

          <div>
            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div>
            <label>Notes (Optional)</label>
            <input 
              type="text" 
              name="notes" 
              value={formData.notes}
              onChange={handleChange}
              placeholder="e.g. Follow up in 1 week"
            />
          </div>

          <button disabled={loading} type="submit" className="btn btn-primary" style={{ marginTop: '16px' }}>
            {loading ? <div className="loader"></div> : 'Save Application'}
          </button>
        </form>
      </div>
    </div>
  );
}
