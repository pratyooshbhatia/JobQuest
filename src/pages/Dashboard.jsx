import React, { useEffect, useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { getJobs, updateJobStatus, deleteJob } from '../services/jobService';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Edit } from 'lucide-react';

export default function Dashboard() {
  const { currentUser } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchJobs() {
      try {
        const userJobs = await getJobs(currentUser.uid);
        setJobs(userJobs);
      } catch (error) {
        console.error("Failed to fetch jobs", error);
      } finally {
        setLoading(false);
      }
    }
    fetchJobs();
  }, [currentUser]);

  const stats = useMemo(() => {
    return {
      total: jobs.length,
      applied: jobs.filter(j => j.status === 'Applied').length,
      interview: jobs.filter(j => j.status === 'Interview').length,
      offer: jobs.filter(j => j.status === 'Offer').length,
    };
  }, [jobs]);

  async function handleStatusChange(jobId, newStatus) {
    try {
      await updateJobStatus(jobId, newStatus);
      setJobs(jobs.map(j => j.id === jobId ? { ...j, status: newStatus } : j));
    } catch (error) {
      alert("Failed to update status");
    }
  }

  async function handleDelete(jobId) {
    if (window.confirm("Are you sure you want to delete this application?")) {
      try {
        await deleteJob(jobId);
        setJobs(jobs.filter(j => j.id !== jobId));
      } catch (error) {
        alert("Failed to delete job");
      }
    }
  }

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}><div className="loader"></div></div>;

  return (
    <div className="app-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h2>My Applications</h2>
        <Link to="/add" className="btn btn-primary">
          <Plus size={20} /> Add Job
        </Link>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px',
        marginBottom: '40px'
      }}>
        <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '2rem', color: 'var(--primary)' }}>{stats.total}</h3>
          <p style={{ color: 'var(--text-muted)' }}>Total Applied</p>
        </div>
        <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '2rem', color: 'var(--status-interview)' }}>{stats.interview}</h3>
          <p style={{ color: 'var(--text-muted)' }}>Interviews</p>
        </div>
        <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '2rem', color: 'var(--status-offer)' }}>{stats.offer}</h3>
          <p style={{ color: 'var(--text-muted)' }}>Offers</p>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '24px' }}>
        {jobs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
            <p>No job applications yet. Start tracking your journey!</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--surface-border)' }}>
                  <th style={{ padding: '12px' }}>Company</th>
                  <th style={{ padding: '12px' }}>Role</th>
                  <th style={{ padding: '12px' }}>Date</th>
                  <th style={{ padding: '12px' }}>Status</th>
                  <th style={{ padding: '12px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map(job => (
                  <tr key={job.id} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                    <td style={{ padding: '16px 12px', fontWeight: '500' }}>{job.company}</td>
                    <td style={{ padding: '16px 12px', color: 'var(--text-muted)' }}>{job.role}</td>
                    <td style={{ padding: '16px 12px', color: 'var(--text-muted)' }}>
                      {new Date(job.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '16px 12px' }}>
                      <select 
                        value={job.status} 
                        onChange={(e) => handleStatusChange(job.id, e.target.value)}
                        style={{ 
                          padding: '6px 10px', 
                          borderRadius: '20px', 
                          fontSize: '0.85rem',
                          width: 'auto',
                          background: 'rgba(15, 17, 26, 0.5)'
                        }}
                        className={`badge badge-${job.status.toLowerCase()}`}
                      >
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                    <td style={{ padding: '16px 12px', textAlign: 'right' }}>
                      <button 
                        onClick={() => handleDelete(job.id)}
                        className="btn-ghost" 
                        style={{ padding: '8px', border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--status-rejected)' }}
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
