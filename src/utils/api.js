// Fuzz App API utility (mock)
import { mentors } from '../data/mentors';
import { questions } from '../data/questions';
import { users } from '../data/users';

export function getMentors() {
  return mentors;
}

export function getQuestions() {
  return questions;
}

export function getUsers() {
  return users;
}
