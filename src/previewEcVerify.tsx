import { createRoot } from 'react-dom/client';
import { ExamCenterScreen } from './components/examCenter/ExamCenterScreen';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <ExamCenterScreen
      onBack={() => {}}
      initialLevel="B1"
      studentUid="verify-student"
      studentName="Verification Student"
      isAdmin={false}
    />
  </ErrorBoundary>
);
