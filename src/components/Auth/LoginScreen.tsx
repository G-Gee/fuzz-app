import React, { useState } from 'react';
import { useUser } from '../../utils/UserContext';

// Create login form with email/password fields and basic validation
const LoginScreen: React.FC = () => {
  const { setRole, setUser } = useUser();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login: set user as student or mentor based on email
    if (form.email.endsWith('@westmont.edu')) {
      setRole('student');
      setUser({ email: form.email, role: 'student' });
    } else {
      setRole('mentor');
      setUser({ email: form.email, role: 'mentor' });
    }
    alert('Login successful!');
  };
  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 320, margin: '40px auto', background: '#fff', padding: 24, borderRadius: 16 }}>
      <h2>Login</h2>
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required style={{ width: '100%', marginBottom: 12 }} />
      <input name="password" placeholder="Password" type="password" value={form.password} onChange={handleChange} required style={{ width: '100%', marginBottom: 12 }} />
      {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}
      <button type="submit" style={{ width: '100%', background: '#002366', color: '#fff', borderRadius: 50, padding: '12px 24px', border: 'none', fontWeight: 600 }}>Login</button>
    </form>
  );
};

export default LoginScreen;
