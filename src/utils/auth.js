// Fuzz App auth utility (mock)
export function validateStudentEmail(email) {
  return email.endsWith('@westmont.edu');
}

export function isMentorApproved(user) {
  return user.role !== 'mentor' || user.approved;
}
