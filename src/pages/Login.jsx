import React, { useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const emailRef = useRef();
  const passwordRef = useRef();
  const { login, signup, loginWithGoogle } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isLoginView, setIsLoginView] = useState(true);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setError('');
      setLoading(true);
      if (isLoginView) {
        await login(emailRef.current.value, passwordRef.current.value);
      } else {
        await signup(emailRef.current.value, passwordRef.current.value);
      }
      navigate('/');
    } catch (err) {
      setError('Failed to sign in. Check credentials or Firebase config.');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    try {
      setError('');
      setLoading(true);
      await loginWithGoogle();
      navigate('/');
    } catch (err) {
      setError('Failed to sign in with Google.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="glass-panel" style={{ padding: '40px', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>
          {isLoginView ? 'Welcome Back' : 'Create an Account'}
        </h2>
        
        {error && <div style={{ 
          background: 'rgba(239, 68, 68, 0.1)', 
          color: 'var(--status-rejected)', 
          padding: '12px', 
          borderRadius: '8px', 
          marginBottom: '20px',
          textAlign: 'center'
        }}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label>Email</label>
            <input type="email" ref={emailRef} required placeholder="you@example.com" />
          </div>
          <div>
            <label>Password</label>
            <input type="password" ref={passwordRef} required placeholder="••••••••" />
          </div>
          <button disabled={loading} className="btn btn-primary" type="submit" style={{ marginTop: '10px' }}>
            {loading ? <div className="loader"></div> : isLoginView ? 'Log In' : 'Sign Up'}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', margin: '24px 0' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--surface-border)' }}></div>
          <span style={{ margin: '0 16px', color: 'var(--text-muted)', fontSize: '0.875rem' }}>OR</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--surface-border)' }}></div>
        </div>

        <button 
          onClick={handleGoogleLogin} 
          disabled={loading} 
          className="btn" 
          type="button"
          style={{ 
            width: '100%', 
            background: 'rgba(255, 255, 255, 0.9)', 
            color: '#333',
            border: 'none',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" style={{ width: '20px', height: '20px', marginRight: '10px' }} />
          Sign in with Google
        </button>

        <div style={{ textAlign: 'center', marginTop: '24px', color: 'var(--text-muted)' }}>
          {isLoginView ? "Don't have an account? " : "Already have an account? "}
          <button 
            className="btn-ghost" 
            style={{ border: 'none', background: 'none', color: 'var(--primary)', padding: 0 }}
            onClick={() => setIsLoginView(!isLoginView)}
          >
            {isLoginView ? 'Sign Up' : 'Log In'}
          </button>
        </div>
      </div>
    </div>
  );
}
