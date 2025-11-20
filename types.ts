export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard'
}

export interface Subject {
  id: string;
  name: string;
  difficulty: Difficulty;
}

export interface GeneratedPlanItem {
  subjectName: string;
  hoursAllocated: number;
  difficulty: Difficulty;
  notes: string;
}

export interface StudyPlan {
  id: string;
  examDate: string;
  subjects: Subject[];
  schedule: GeneratedPlanItem[];
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  priority: 'Low' | 'Medium' | 'High';
  completed: boolean;
  dueDate: string;
}

export interface AppData {
  tasks: Task[];
  currentPlan: StudyPlan | null;
}