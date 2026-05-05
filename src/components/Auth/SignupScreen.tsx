import React, { useState } from 'react';
import { useUser, UserRole } from '../../utils/UserContext';

// Create signup form with validation for @westmont.edu emails if student
const SignupScreen: React.FC = () => {
  const { setRole, setUser } = useUser();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const [error, setError] = useState('');
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.role === 'student' && !form.email.endsWith('@westmont.edu')) {
      setError('Students must use a @westmont.edu email.');
      return;
    }
    const role = form.role === 'student' ? 'student' : 'mentor';
    setRole(role);
    setUser({ ...form, status: form.role === 'mentor' ? 'pending' : 'active' });
    alert('Signup successful!');
  };
  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 320, margin: '40px auto', background: '#fff', padding: 24, borderRadius: 16 }}>
      <h2>Sign Up</h2>
      <select name="role" value={form.role} onChange={handleChange} style={{ width: '100%', marginBottom: 12 }}>
        <option value="student">Student</option>
        <option value="mentor">Mentor</option>
      </select>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required style={{ width: '100%', marginBottom: 12 }} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required style={{ width: '100%', marginBottom: 12 }} />
      <input name="password" placeholder="Password" type="password" value={form.password} onChange={handleChange} required style={{ width: '100%', marginBottom: 12 }} />
      {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}
      <button type="submit" style={{ width: '100%', background: '#002366', color: '#fff', borderRadius: 50, padding: '12px 24px', border: 'none', fontWeight: 600 }}>Sign Up</button>
    </form>
  );
};

export default SignupScreen;
