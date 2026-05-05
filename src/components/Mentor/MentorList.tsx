import React, { useState } from 'react';
import { mentors } from '../../data/mentors';
import { tags } from '../../data/tags';
import MentorCard from './MentorCard';

// List MentorCard components, filter by tag, and show "Request to Connect" button
const MentorList: React.FC = () => {
  const [filter, setFilter] = useState('');
  const filtered = filter ? mentors.filter(m => m.topics.includes(filter)) : mentors;
  return (
    <div style={{ maxWidth: 600, margin: '40px auto' }}>
      <h2>Mentor Suggestions</h2>
      <div style={{ marginBottom: 16 }}>
        <span>Filter by topic: </span>
        {tags.map(tag => (
          <button
            key={tag}
            onClick={() => setFilter(tag === filter ? '' : tag)}
            style={{
              background: tag === filter ? '#002366' : '#F5A623',
              color: tag === filter ? '#fff' : '#002366',
              border: 'none',
              borderRadius: 9999,
              padding: '4px 12px',
              marginRight: 8,
              cursor: 'pointer'
            }}
          >
            {tag}
          </button>
        ))}
      </div>
      {filtered.map(mentor => (
        <MentorCard key={mentor.id} mentor={mentor} />
      ))}
    </div>
  );
};

export default MentorList;
