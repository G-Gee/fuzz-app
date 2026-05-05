import React, { useState } from 'react';
import { questions } from '../../data/questions';
import { tags } from '../../data/tags';
import QuestionCard from './QuestionCard';

// List QuestionCard components, filter by tag
const QuestionFeed: React.FC = () => {
  const [filter, setFilter] = useState('');
  const filtered = filter ? questions.filter(q => q.tags.includes(filter)) : questions;
  return (
    <div style={{ maxWidth: 600, margin: '40px auto' }}>
      <h2>Questions Feed</h2>
      <div style={{ marginBottom: 16 }}>
        <span>Filter by tag: </span>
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
      {filtered.map(q => (
        <QuestionCard key={q.id} question={q} />
      ))}
    </div>
  );
};

export default QuestionFeed;
