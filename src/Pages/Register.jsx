import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import Header from '../Components/header';
import Footer from '../Components/footer';
import { useAuth } from '../hooks/useAuth';
import '../styles-auth.css';

function Register() {
  const { user, loading, register } = useAuth();
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Already logged in (or just registered): go to the home page
  if (user) return <Navigate to="/" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(form);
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
          <h1 className="auth-title">Register</h1>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} autoComplete="name" required />
          <label htmlFor="username">Username</label>
          <input id="username" name="username" value={form.username} onChange={handleChange} autoComplete="username" required />
          <p className="auth-hint">3 to 20 letters or numbers</p>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={form.password} onChange={handleChange} autoComplete="new-password" required />
          <p className="auth-hint">At least 8 characters, with one number and one special character</p>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button type="submit" className="auth-button" disabled={loading || submitting}>
            {submitting ? 'Creating account...' : 'Register'}
          </button>
          <p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p>
        </form>
      </div>
      <Footer />
    </div>
  );
}

export default Register;
