import '../src/index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { OralExaminerView } from '../src/components/oralExaminer/OralExaminerView';
import type { UserProfile } from '../src/types/account';

const demoUser: UserProfile = {
  id: 'verify-student-voice-1',
  name: 'Sara Test',
  email: 'sara@example.com',
  role: 'student',
  createdAt: new Date().toISOString(),
  lastActiveAt: new Date().toISOString(),
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <OralExaminerView currentUser={demoUser} />
  </StrictMode>
);
