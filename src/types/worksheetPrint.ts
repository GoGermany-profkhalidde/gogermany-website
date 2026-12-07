export type WorksheetLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface WorksheetTaskItem {
  number: number;
  prompt: string;
  solution: string;
}

export interface StudioWorksheetExercise {
  id: string;
  title: string;
  level: WorksheetLevel;
  category: string;
  tasks: WorksheetTaskItem[];
  isBuiltInTemplate?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WorksheetStudentPage {
  kind: 'student';
  sheetIndex: number; // 1-based student sheet index
  pageNumber: number; // 1-based overall page number
  totalPages: number;
  startTaskNumber: number;
  endTaskNumber: number;
  tasks: WorksheetTaskItem[];
}

export interface WorksheetSolutionPage {
  kind: 'solutions';
  pageNumber: number; // 1-based overall page number
  totalPages: number;
  startTaskNumber: number;
  endTaskNumber: number;
  tasks: WorksheetTaskItem[];
}

export interface WorksheetPagePlan {
  exerciseTitle: string;
  level: WorksheetLevel;
  totalTasks: number;
  totalPages: number;
  studentPages: WorksheetStudentPage[];
  solutionPages: WorksheetSolutionPage[];
}
