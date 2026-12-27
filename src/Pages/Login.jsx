import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import Header from '../Components/header';
import Footer from '../Components/footer';
import { useAuth } from '../hooks/useAuth';
import '../styles-auth.css';

function Login() {
  const { user, loading, login } = useAuth();
  const [form, setForm] = useState({ login: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Already logged in (or just logged in): go to the home page
  if (user) return <Navigate to="/" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(form);
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <div className="App">
      <Header />
      <div className="auth-container">
        <form className="auth-form" onSubmit={handleSubmit}>
          <h1 className="auth-title">Login</h1>
          <label htmlFor="login">Email or username</label>
          <input id="login" name="login" value={form.login} onChange={handleChange} autoComplete="username" required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={form.password} onChange={handleChange} autoComplete="current-password" required />
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button type="submit" className="auth-button" disabled={loading || submitting}>
            {submitting ? 'Logging in...' : 'Login'}
          </button>
          <p className="auth-switch">No account yet? <Link to="/register">Register</Link></p>
        </form>
      </div>
      <Footer />
    </div>
  );
}

export default Login;
