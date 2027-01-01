import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import Field from '../components/Field';
import { useAuth } from '../context/AuthContext';
import { demoAdmin } from '../services/authService';
import { config } from '../config';

export default function AdminLogin() {
  const { admin, loginAdmin } = useAuth();
  const from = useLocation().state?.from ?? '/admin/dashboard';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  if (admin) return <Navigate to={from} replace />;
  const submit = async (e) => {
    e.preventDefault();
    try { await loginAdmin(email, password); } catch (err) { setError(err.message); }
  };
  return (
    <div className="admin-login">
      <form className="card stack" onSubmit={submit}>
        <div><p className="eyebrow">{config.name}</p><h1 className="h2">Admin login</h1></div>
        <p className="note"><b>Demo authentication, not secure.</b><br />Email: {demoAdmin.email}<br />Password: {demoAdmin.password}</p>
        <Field label="Email or username" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required />
        <Field label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn btn-primary">Login</button>
        <Link className="link" to="/">Back to store</Link>
      </form>
    </div>
  );
}
