import React, { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthLayout from '../Components/authlayout';
import PasswordInput from '../Components/passwordinput';
import { useAuth } from '../hooks/useAuth';

function Login() {
  const { user, loading, login } = useAuth();
  const location = useLocation();
  const [form, setForm] = useState({ login: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Already logged in (or just logged in): go back to where they came from
  if (user) return <Navigate to={location.state?.from || '/'} replace />;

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
    <AuthLayout title="Log In" subtitle="Welcome back! Log in to see your cart.">
      <form className="auth-form" onSubmit={handleSubmit}>
        <label htmlFor="login">Email or username</label>
        <input id="login" name="login" placeholder="Enter your email or username" value={form.login} onChange={handleChange} autoComplete="username" required />
        <label htmlFor="password">Password</label>
        <PasswordInput id="password" name="password" placeholder="Enter your password" value={form.password} onChange={handleChange} autoComplete="current-password" required />
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button type="submit" className="auth-button" disabled={loading || submitting}>
          {submitting ? 'Logging in...' : 'Login'}
        </button>
        <p className="auth-switch">No account yet? <Link to="/register" state={location.state}>Register</Link></p>
      </form>
    </AuthLayout>
  );
}

export default Login;
