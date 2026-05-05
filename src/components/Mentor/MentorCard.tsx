import React from 'react';

interface MentorCardProps {
  mentor: {
    id: number;
    name: string;
    major: string;
    topics: string[];
    availability: string;
    photo: string;
  };
}

const MentorCard: React.FC<MentorCardProps> = ({ mentor }) => {
  return (
    <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', padding: 24, marginBottom: 16, display: 'flex', alignItems: 'center' }}>
      <img src={mentor.photo} alt={mentor.name} style={{ width: 64, height: 64, borderRadius: '50%', marginRight: 16 }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 18 }}>{mentor.name}</div>
        <div style={{ color: '#888', marginBottom: 4 }}>{mentor.major}</div>
        <div>
          {mentor.topics.map(topic => (
            <span key={topic} style={{ background: '#F5A623', color: '#002366', borderRadius: 9999, padding: '4px 12px', marginRight: 8, fontSize: 12 }}>{topic}</span>
          ))}
        </div>
        <div style={{ marginTop: 4, fontSize: 12, color: '#002366' }}>{mentor.availability}</div>
      </div>
      <button style={{ background: '#002366', color: '#fff', borderRadius: 50, padding: '8px 16px', border: 'none', fontWeight: 600, marginLeft: 16 }}>Request to Connect</button>
    </div>
  );
};

export default MentorCard;
