import React, { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthLayout from '../Components/authlayout';
import PasswordInput from '../Components/passwordinput';
import { useAuth } from '../hooks/useAuth';

function Register() {
  const { user, loading, register } = useAuth();
  const location = useLocation();
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Already logged in (or just registered): go back to where they came from
  if (user) return <Navigate to={location.state?.from || '/'} replace />;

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
    <AuthLayout title="Create your account" subtitle="Save your cart and pick it up on any device.">
      <form className="auth-form" style={{ marginTop: '20px'}} onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" placeholder="Enter your name" value={form.name} onChange={handleChange} autoComplete="name" required />
        <label htmlFor="username">Username</label>
        <input id="username" name="username" placeholder="Enter 3 to 20 letters or numbers" value={form.username} onChange={handleChange} autoComplete="username" required />
        <label htmlFor="email">Email</label>
        <input id="email" name="email" placeholder="Enter your email" type="email" value={form.email} onChange={handleChange} autoComplete="email" required />
        <label htmlFor="password">Password</label>
        <PasswordInput id="password" name="password" placeholder="Enter your password" value={form.password} onChange={handleChange} autoComplete="new-password" required />
        <p className="auth-hint">At least 8 characters, with one number and one special character</p>
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button type="submit" className="auth-button" disabled={loading || submitting}>
          {submitting ? 'Creating account...' : 'Register'}
        </button>
        <p className="auth-switch">Already have an account? <Link to="/login" state={location.state}>Login</Link></p>
      </form>
    </AuthLayout>
  );
}

export default Register;
