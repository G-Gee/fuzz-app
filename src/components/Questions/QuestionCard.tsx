import React from 'react';
import AnswerCard from './AnswerCard';
import { Question, Answer } from '../../types';

interface QuestionCardProps {
  question: any; // Accepts legacy mock data shape
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question }) => {
  // Map legacy mock data to new types for display
  const mappedQuestion: Question = {
    id: String(question.id),
    title: question.text || question.title || '',
    content: question.text || question.content || '',
    tags: question.tags || [],
    author: typeof question.author === 'string' ? { id: '', name: question.author, email: '' } : question.author,
    createdAt: question.timestamp || question.createdAt || '',
    answers: (question.answers || []).map((a: any) => ({
      text: a.text,
      mentor: a.mentor,
      timestamp: a.timestamp
    }))
  };

  return (
    <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', padding: 16, marginBottom: 16 }}>
      <div style={{ fontWeight: 600 }}>{mappedQuestion.title}</div>
      <div style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>
        {mappedQuestion.tags.map(tag => (
          <span key={tag} style={{ background: '#F5A623', color: '#002366', borderRadius: 9999, padding: '2px 8px', marginRight: 4 }}>{tag}</span>
        ))}
        &nbsp;by {mappedQuestion.author.name} • {new Date(mappedQuestion.createdAt).toLocaleString()}
      </div>
      <div style={{ margin: '8px 0 0 0' }}>
        {mappedQuestion.answers && mappedQuestion.answers.length > 0 ? (
          mappedQuestion.answers.map((a: Answer, i: number) => (
            <AnswerCard key={i} answer={a} />
          ))
        ) : (
          <div style={{ color: '#aaa', fontSize: 13 }}>No answers yet.</div>
        )}
      </div>
    </div>
  );
};

export default QuestionCard;
