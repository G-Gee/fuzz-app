import React from 'react';
import { useUser } from '../../utils/UserContext';

const ProfileScreen: React.FC = () => {
  const { user } = useUser();
  if (!user) return <div>Please log in.</div>;
  return (
    <div style={{ maxWidth: 400, margin: '40px auto', background: '#fff', padding: 24, borderRadius: 16 }}>
      <h2>Profile</h2>
      <div><b>Name:</b> {user.name}</div>
      <div><b>Email:</b> {user.email}</div>
      <div><b>Role:</b> {user.role}</div>
      {user.major && <div><b>Major:</b> {user.major}</div>}
      {user.hometown && <div><b>Hometown:</b> {user.hometown}</div>}
      {user.interests && (
        <div><b>Interests:</b> {user.interests.map((i: string) => <span key={i} style={{ marginRight: 8 }}>{i}</span>)}</div>
      )}
      <a href="#" onClick={e => {e.preventDefault(); window.dispatchEvent(new CustomEvent('nav', { detail: 'editProfile' }));}} style={{ display: 'inline-block', marginTop: 16, color: '#002366' }}>Edit Profile</a>
    </div>
  );
};

export default ProfileScreen;
