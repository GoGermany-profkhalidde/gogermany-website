import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { AdminExerciseStudioPanel } from '../src/components/admin/AdminExerciseStudioPanel';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AdminExerciseStudioPanel />
  </StrictMode>
);
