import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, LogOut } from 'lucide-react';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleLogout() {
    setError('');
    try {
      await logout();
      navigate('/login');
    } catch {
      setError('Failed to log out');
    }
  }

  return (
    <nav style={{ 
      padding: '16px 24px', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      borderBottom: '1px solid var(--surface-border)',
      marginBottom: '32px',
      background: 'rgba(15, 17, 26, 0.7)',
      backdropFilter: 'blur(10px)'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)' }}>
        <Briefcase color="var(--primary)" size={28} />
        <h2>JobQuest</h2>
      </Link>

      {currentUser && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {currentUser.email}
          </span>
          <button onClick={handleLogout} className="btn btn-ghost" style={{ padding: '8px', gap: '4px' }}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
