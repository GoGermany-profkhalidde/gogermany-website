import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { ExamCenterScreen } from './components/examCenter/ExamCenterScreen.tsx';
import { SelectionTranslatePopover } from './components/translate/SelectionTranslatePopover.tsx';
import { initPwaInstallCapture } from './hooks/usePwaInstall.ts';
import './index.css';

initPwaInstallCapture();
registerSW({ immediate: true });

const devParams =
  import.meta.env.DEV &&
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? new URLSearchParams(window.location.search)
    : null;

const devPreviewMode = devParams?.get('devPreview');
const isDevExamPreview = devPreviewMode === 'exam-center' || devPreviewMode === 'telc-trainer';
const isDevAdmin = devParams?.get('devAdmin') === '1';

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    {isDevExamPreview ? (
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
