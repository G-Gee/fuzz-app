# Fuzz App: Westmont College Mentorship Platform

## 🌿 App Purpose
Fuzz is a community-driven mentorship app for incoming freshmen at Westmont College. It allows students to:
- Connect with mentors based on interests and topics
- Ask questions and receive answers from mentors
- Use an AI chatbot for Westmont-specific FAQs
- Communicate via direct messaging (DM)

## 🧩 Core Features
- User authentication (students must use @westmont.edu email; mentors need admin approval)
- Student and mentor profiles (name, email, major, hometown, profile photo, interests/tags, availability)
- Mentor matching based on shared tags and demographics
- Ask Questions board with tags (topics like Basketball, Dorms, Faith)
- Grouped feeds for questions and answers by topic
- AI chatbot component (simulate initially; GPT-4 integration later)
- 1:1 Direct Messaging between students and mentors
- Admin dashboard for mentor approvals and content moderation

## 🎨 Design System
- Primary color: Deep Westmont Blue (#002366)
- Accent color: Sunrise Orange (#F5A623)
- Font: Inter, sans-serif
- Style: Minimalist, rounded UI, mobile-first design

## 🏗️ Tech Stack
- React (frontend)
- Context API or Redux (state management)
- Firebase or Supabase (backend for auth, data, chat)
- CSS Modules or Tailwind CSS (styling)
- Git for version control

## 📁 Project Structure
- /src/components (feature-based UI components)
- /src/data (mock data for mentors, questions, tags)
- /src/styles (theme.js for colors, global styles)
- /src/utils (auth.js, api.js for backend logic)
- App.tsx (main app)
- index.tsx (ReactDOM render)

## 🚀 Getting Started
1. Install dependencies:
   ```zsh
   npm install
   ```
2. Start the development server:
   ```zsh
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧠 Copilot Directives
// Create a signup form with email validation (must use @westmont.edu for students)
// Build a mentor profile card with profile photo, name, major, mentorship topics
// Filter mentors by shared interests/tags using .filter() in JavaScript
// Create a multi-select bubble UI component for tags
// Create a question form with tag selection, linked to user profile
// Build a group feed page that filters questions by tag
// Create a chat component with user-to-user messaging
// Style all buttons with rounded corners, deep blue background, white text
// Add a dark mode toggle with matching color palette
// Implement a state hook to manage user role (student/mentor/admin)
// Create admin approval logic for mentors (approved = true/false)
// Set up Firebase authentication and Firestore schema for users, questions, and messages