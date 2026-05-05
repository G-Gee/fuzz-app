import React, { useState } from 'react';
import { useUser } from '../../utils/UserContext';
import { tags } from '../../data/tags';

// Edit profile form with photo upload, interests, and mentor topics
const EditProfile: React.FC = () => {
  const { user, setUser } = useUser();
  const [form, setForm] = useState({
    name: user?.name || '',
    major: user?.major || '',
    hometown: user?.hometown || '',
    interests: user?.interests || [],
  });
  const toggleInterest = (tag: string) => {
    setForm(f => ({
      ...f,
      interests: f.interests.includes(tag)
        ? f.interests.filter((t: string) => t !== tag)
        : [...f.interests, tag],
    }));
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({ ...user, ...form });
    alert('Profile updated!');
    window.dispatchEvent(new CustomEvent('nav', { detail: 'profile' }));
  };
  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '40px auto', background: '#fff', padding: 24, borderRadius: 16 }}>
      <h2>Edit Profile</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required style={{ width: '100%', marginBottom: 12 }} />
      <input name="major" placeholder="Major" value={form.major} onChange={handleChange} style={{ width: '100%', marginBottom: 12 }} />
      <input name="hometown" placeholder="Hometown" value={form.hometown} onChange={handleChange} style={{ width: '100%', marginBottom: 12 }} />
      <div style={{ marginBottom: 12 }}>
        <b>Interests:</b><br />
        {tags.map(tag => (
          <button type="button" key={tag} onClick={() => toggleInterest(tag)} style={{
            background: form.interests.includes(tag) ? '#002366' : '#F5A623',
            color: form.interests.includes(tag) ? '#fff' : '#002366',
            border: 'none', borderRadius: 9999, padding: '4px 12px', marginRight: 8, marginBottom: 4, cursor: 'pointer'
          }}>{tag}</button>
        ))}
      </div>
      <button type="submit" style={{ width: '100%', background: '#002366', color: '#fff', borderRadius: 50, padding: '12px 24px', border: 'none', fontWeight: 600 }}>Save</button>
    </form>
  );
};

export default EditProfile;
