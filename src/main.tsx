import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { ExamCenterScreen } from './components/examCenter/ExamCenterScreen.tsx';
import './index.css';

const isDevExamPreview =
  import.meta.env.DEV &&
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') &&
  new URLSearchParams(window.location.search).get('devPreview') === 'exam-center';

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    {isDevExamPreview ? (
      <ExamCenterScreen
        onBack={() => {
          window.location.href = '/';
        }}
        initialLevel="B1"
        studentUid="dev-preview-student"
        studentName="Demo Schüler"
      />
    ) : (
      <App />
    )}
  </ErrorBoundary>
);
