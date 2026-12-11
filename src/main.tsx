import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { DozentenStudioScreen } from './components/dozentenStudio/DozentenStudioScreen.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { ExamCenterScreen } from './components/examCenter/ExamCenterScreen.tsx';
import { SelectionTranslatePopover } from './components/translate/SelectionTranslatePopover.tsx';
import './index.css';

const devParams =
  import.meta.env.DEV &&
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? new URLSearchParams(window.location.search)
    : null;

const devPreviewMode = devParams?.get('devPreview');
const isDevExamPreview = devPreviewMode === 'exam-center' || devPreviewMode === 'telc-trainer';
const isDevDozentenPreview = devPreviewMode === 'dozenten-studio';
const isDevAdmin = devParams?.get('devAdmin') === '1';

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    {isDevDozentenPreview ? (
      <DozentenStudioScreen
        currentUser={{
          id: 'dev-dozent-preview',
          email: 'prof.khalid.de@gmail.com',
          fullName: 'Prof. Khalid',
          targetLevel: 'B2',
          role: 'admin',
          firebaseRole: 'dozent',
          status: 'active',
          isApproved: true,
          vipStatus: 'approved',
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        }}
        onBackAdmin={() => {
          window.location.href = '/';
        }}
        onBackHome={() => {
          window.location.href = '/';
        }}
      />
    ) : isDevExamPreview ? (
      <>
        <ExamCenterScreen
          onBack={() => {
            window.location.href = '/';
          }}
          initialLevel={devPreviewMode === 'telc-trainer' ? 'B2' : 'B1'}
          initialTab={devPreviewMode === 'telc-trainer' ? 'telc-sim' : 'catalog'}
          isAdmin={isDevAdmin}
          studentUid="dev-preview-student"
          studentName="Demo Schüler"
        />
        <SelectionTranslatePopover />
      </>
    ) : (
      <App />
    )}
  </ErrorBoundary>
);
