import { Component, input, inject, computed, effect } from '@angular/core';
import { Course } from '../../models/course.model';
import { CourseProgressService } from '../../services/course-progress.service';
import { CourseHeaderComponent } from './course-header/course-header.component';
import { CourseCurriculumComponent } from './course-curriculum/course-curriculum.component';
import { CourseProgressSidebarComponent } from './course-progress-sidebar/course-progress-sidebar.component';

@Component({
  selector: 'app-course-overview-page',
  standalone: true,
  imports: [
    CourseHeaderComponent,
    CourseCurriculumComponent,
    CourseProgressSidebarComponent,
  ],
  templateUrl: './course-overview-page.component.html',
  styleUrl: './course-overview-page.component.css',
})
export class CourseOverviewPageComponent {
  readonly course = input.required<Course>();
  private readonly progressService = inject(CourseProgressService);

  readonly progress = computed(
    () => this.progressService.progress() ?? this.progressService.loadProgress(this.course())
  );

  readonly flattenedSteps = computed(() => this.progressService.flattenSteps(this.course()));
  readonly totalSteps = computed(() => this.flattenedSteps().length);

  readonly nextStep = computed(() => {
    const completed = new Set(this.progress().completedStepKeys);
    return this.flattenedSteps().find((s) => !completed.has(s.key)) ?? null;
  });

  constructor() {
    effect(() => {
      this.progressService.loadProgress(this.course());
    });
  }

  onToggleStep(stepKey: string): void {
    this.progressService.toggleStepCompleted(this.course(), stepKey);
  }

  onSelectStep(stepKey: string): void {
    this.progressService.setCurrentStep(this.course(), stepKey);
  }

  onResetProgress(): void {
    this.progressService.resetProgress(this.course());
  }
}
