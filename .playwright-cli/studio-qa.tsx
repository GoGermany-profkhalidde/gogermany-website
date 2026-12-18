import React from 'react';
import ReactDOM from 'react-dom/client';
import '../src/index.css';
import { AdminExerciseStudioPanel } from '../src/components/admin/AdminExerciseStudioPanel';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AdminExerciseStudioPanel />
  </React.StrictMode>
);
