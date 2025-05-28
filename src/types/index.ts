export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Question {
  id: string;
  title: string;
  content: string;
  author: User;
  createdAt: Date;
}

export interface Mentor {
  id: string;
  name: string;
  expertise: string[];
  available: boolean;
}