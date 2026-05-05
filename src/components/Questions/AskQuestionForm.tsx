import React, { useState } from 'react';
import { tags } from '../../data/tags';

// Form to submit a question with textarea and tag multi-select
const AskQuestionForm: React.FC = () => {
  const [text, setText] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    setSelectedTags(selectedTags.includes(tag)
      ? selectedTags.filter(t => t !== tag)
      : [...selectedTags, tag]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Question posted!\n${text}\nTags: ${selectedTags.join(', ')}`);
    setText('');
    setSelectedTags([]);
  };

  return (
    <form onSubmit={handleSubmit} style={{ background: '#fff', padding: 24, borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', marginBottom: 24 }}>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Ask your question..."
        required
        style={{ width: '100%', minHeight: 60, marginBottom: 12, borderRadius: 8, border: '1px solid #ccc', padding: 8 }}
      />
      <div style={{ marginBottom: 12 }}>
        {tags.map(tag => (
          <button
            type="button"
            key={tag}
            onClick={() => toggleTag(tag)}
            style={{
              background: selectedTags.includes(tag) ? '#002366' : '#F5A623',
              color: selectedTags.includes(tag) ? '#fff' : '#002366',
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
      <button type="submit" style={{ background: '#002366', color: '#fff', borderRadius: 50, padding: '8px 16px', border: 'none', fontWeight: 600 }}>
        Post
      </button>
    </form>
  );
};

export default AskQuestionForm;
