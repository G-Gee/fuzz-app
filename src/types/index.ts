export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Answer {
  text: string;
  mentor: string; // mentor name or id
  timestamp: string;
}

export interface Question {
  id: string;
  title: string;
  content: string;
  tags: string[];
  author: User;
  createdAt: string;
  answers: Answer[];
}

export interface Mentor {
  id: string;
  name: string;
  expertise: string[];
  available: boolean;
}

export interface FuzzItemProps {
  id: string | number;
  title: string;
  description: string;
  onClick: () => void;
}