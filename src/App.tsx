import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FuzzList from './components/FuzzList';
import FuzzForm from './components/FuzzForm';
import LoginScreen from './components/Auth/LoginScreen';
import SignupScreen from './components/Auth/SignupScreen';
import ProfileScreen from './components/Profile/ProfileScreen';
import EditProfile from './components/Profile/EditProfile';
import MentorList from './components/Mentor/MentorList';
import MentorCard from './components/Mentor/MentorCard';
import MentorProfile from './components/Mentor/MentorProfile';
import AskQuestionForm from './components/Questions/AskQuestionForm';
import QuestionFeed from './components/Questions/QuestionFeed';
import QuestionCard from './components/Questions/QuestionCard';
import AnswerCard from './components/Questions/AnswerCard';
import ChatScreen from './components/Chat/ChatScreen';
import ChatList from './components/Chat/ChatList';
import AIChatScreen from './components/AI/AIChatScreen';
import AdminDashboard from './components/Admin/AdminDashboard';
import { useUser } from './utils/UserContext';

const dummyItems = [
  {
    id: 1,
    title: 'Welcome to Fuzz!',
    description: 'This is a sample item. Replace with your own.',
    onClick: () => alert('Clicked!'),
  },
];

const studentScreens = [
  { key: 'home', label: 'Home', component: <><FuzzForm /><FuzzList items={dummyItems} /></> },
  { key: 'profile', label: 'Profile', component: <ProfileScreen /> },
  { key: 'editProfile', label: 'Edit Profile', component: <EditProfile /> },
  { key: 'mentors', label: 'Mentor List', component: <MentorList /> },
  { key: 'askQuestion', label: 'Ask Question', component: <AskQuestionForm /> },
  { key: 'questionFeed', label: 'Question Feed', component: <QuestionFeed /> },
  { key: 'chatList', label: 'Chat List', component: <ChatList /> },
  { key: 'chatScreen', label: 'Chat Screen', component: <ChatScreen /> },
  { key: 'aiChat', label: 'AI Chat', component: <AIChatScreen /> },
];
const mentorScreens = [
  { key: 'home', label: 'Home', component: <><FuzzForm /><FuzzList items={dummyItems} /></> },
  { key: 'profile', label: 'Profile', component: <ProfileScreen /> },
  { key: 'editProfile', label: 'Edit Profile', component: <EditProfile /> },
  { key: 'questionFeed', label: 'Question Feed', component: <QuestionFeed /> },
  { key: 'chatList', label: 'Chat List', component: <ChatList /> },
  { key: 'chatScreen', label: 'Chat Screen', component: <ChatScreen /> },
  { key: 'aiChat', label: 'AI Chat', component: <AIChatScreen /> },
];
const adminScreens = [
  { key: 'admin', label: 'Admin Dashboard', component: <AdminDashboard /> },
  { key: 'mentors', label: 'Mentor List', component: <MentorList /> },
  { key: 'questionFeed', label: 'Question Feed', component: <QuestionFeed /> },
];

const App: React.FC = () => {
  const { role } = useUser();
  const [screen, setScreen] = useState('home');

  type Screen = { key: string; label: string; component: React.ReactNode };
  let screens: Screen[] = [];
  if (!role) {
    screens = [
      { key: 'login', label: 'Login', component: <LoginScreen /> },
      { key: 'signup', label: 'Signup', component: <SignupScreen /> },
    ];
  } else if (role === 'student') {
    screens = studentScreens;
  } else if (role === 'mentor') {
    screens = mentorScreens;
  } else if (role === 'admin') {
    screens = adminScreens;
  }
  const current = screens.find(s => s.key === screen) || screens[0];

  return (
    <div>
      <Header />
      <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: 16 }}>
        {screens.map(s => (
          <button key={s.key} onClick={() => setScreen(s.key)} style={{ borderRadius: 16, padding: '4px 12px', border: '1px solid #ccc', background: s.key === screen ? '#F5A623' : '#fff', color: s.key === screen ? '#002366' : '#333', cursor: 'pointer' }}>{s.label}</button>
        ))}
      </nav>
      <main style={{ minHeight: 300, padding: 16 }}>
        {current.component}
      </main>
      <Footer />
    </div>
  );
};

export default App;