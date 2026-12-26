import { Injectable, signal, computed } from '@angular/core';
import { Course } from '../models/course.model';
import { CourseProgress, FlattenedStep } from '../models/course-progress.model';


@Injectable({
  providedIn: 'root',
})
export class CourseProgressService {
  private readonly STORAGE_PREFIX = 'course_progress_';

  private readonly _progress = signal<CourseProgress | null>(null);
  readonly progress = this._progress.asReadonly();

  loadProgress(course: Course): CourseProgress {
    const key = this.getStorageKey(course.courseId);
    const saved = localStorage.getItem(key);

    if (saved) {
      try {
        const parsed = JSON.parse(saved) as CourseProgress;
        this._progress.set(parsed);
        return parsed;
      } catch {
        console.warn('Error al leer CourseProgress desde localStorage, inicializando uno nuevo.');
      }
    }

    const flattened = this.flattenSteps(course);
    const initial: CourseProgress = {
      courseId: course.courseId,
      completedStepKeys: [],
      currentStepKey: flattened.length > 0 ? flattened[0].key : null,
      timeSpentMinutes: 0,
      lastUpdated: new Date().toISOString(),
      certificateUnlocked: false,
    };

    this.saveProgress(initial);
    return initial;
  }

  toggleStepCompleted(course: Course, stepKey: string): void {
    const current = this._progress() ?? this.loadProgress(course);
    const completedSet = new Set(current.completedStepKeys);

    if (completedSet.has(stepKey)) {
      completedSet.delete(stepKey);
    } else {
      completedSet.add(stepKey);
    }

    const flattened = this.flattenSteps(course);
    const completedStepKeys = Array.from(completedSet);
    const nextIncomplete = flattened.find((s) => !completedSet.has(s.key)) ?? null;
    const isComplete = flattened.length > 0 && completedStepKeys.length >= flattened.length;

    const updated: CourseProgress = {
      ...current,
      completedStepKeys,
      currentStepKey: nextIncomplete ? nextIncomplete.key : current.currentStepKey,
      lastUpdated: new Date().toISOString(),
      certificateUnlocked: isComplete,
    };

    this.saveProgress(updated);
  }

  setCurrentStep(course: Course, stepKey: string): void {
    const current = this._progress() ?? this.loadProgress(course);
    const updated: CourseProgress = {
      ...current,
      currentStepKey: stepKey,
      lastUpdated: new Date().toISOString(),
    };
    this.saveProgress(updated);
  }

  addTimeSpent(course: Course, minutes: number): void {
    if (minutes <= 0) return;
    const current = this._progress() ?? this.loadProgress(course);
    const updated: CourseProgress = {
      ...current,
      timeSpentMinutes: current.timeSpentMinutes + minutes,
      lastUpdated: new Date().toISOString(),
    };
    this.saveProgress(updated);
  }

  resetProgress(course: Course): void {
    localStorage.removeItem(this.getStorageKey(course.courseId));
    this.loadProgress(course);
  }

  flattenSteps(course: Course): FlattenedStep[] {
    const result: FlattenedStep[] = [];
    for (const section of course.sections) {
      for (const sub of section.subsections ?? []) {
        if (sub.steps && sub.steps.length > 0) {
          for (const step of sub.steps) {
            result.push({
              key: `${section.id}:${sub.id}:${step.stepNumber}`,
              sectionId: section.id,
              sectionTitle: section.title,
              subsectionId: sub.id,
              subsectionLetter: sub.letter,
              stepNumber: step.stepNumber,
              title: step.title,
              description: step.description,
            });
          }
        } else {
          // Si una subsección no tiene steps explícitos, la tratamos como un paso único
          result.push({
            key: `${section.id}:${sub.id}`,
            sectionId: section.id,
            sectionTitle: section.title,
            subsectionId: sub.id,
            subsectionLetter: sub.letter,
            stepNumber: 1,
            title: sub.question,
            description: sub.paragraphs?.[0] ?? '',
          });
        }
      }
    }
    return result;
  }

  getStepKey(sectionId: string, subsectionId: string, stepNumber?: number): string {
    return stepNumber !== undefined
      ? `${sectionId}:${subsectionId}:${stepNumber}`
      : `${sectionId}:${subsectionId}`;
  }

  private saveProgress(progress: CourseProgress): void {
    localStorage.setItem(this.getStorageKey(progress.courseId), JSON.stringify(progress));
    this._progress.set(progress);
  }

  private getStorageKey(courseId: string): string {
    return `${this.STORAGE_PREFIX}${courseId}`;
  }
}
