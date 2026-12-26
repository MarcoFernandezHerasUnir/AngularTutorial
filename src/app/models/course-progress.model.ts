export interface CourseProgress {
  courseId: string;
  completedStepKeys: string[]; // Formato: `${sectionId}:${subsectionId}:${stepNumber}` o `${sectionId}:${subsectionId}`
  currentStepKey: string | null;
  timeSpentMinutes: number;
  lastUpdated: string;
  certificateUnlocked: boolean;
}

export type StepStatus = 'completed' | 'current' | 'available' | 'locked';

export interface FlattenedStep {
  key: string;
  sectionId: string;
  sectionTitle: string;
  subsectionId: string;
  subsectionLetter: string;
  stepNumber: number;
  title: string;
  description: string;
}
