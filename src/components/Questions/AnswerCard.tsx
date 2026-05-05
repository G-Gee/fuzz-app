import React from 'react';
import { Answer } from '../../types';

interface AnswerCardProps {
  answer: Answer;
}

// Display mentor answer with timestamp
const AnswerCard: React.FC<AnswerCardProps> = ({ answer }) => {
  return (
    <div style={{ background: '#f6f8fa', borderRadius: 12, padding: 12, marginTop: 8, marginBottom: 4 }}>
      <div style={{ fontWeight: 500, color: '#002366' }}>{answer.mentor}</div>
      <div style={{ margin: '4px 0' }}>{answer.text}</div>
      <div style={{ fontSize: 11, color: '#888' }}>{new Date(answer.timestamp).toLocaleString()}</div>
    </div>
  );
};

export default AnswerCard;
