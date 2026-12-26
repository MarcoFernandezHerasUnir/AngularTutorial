import { Component, input, output, computed } from '@angular/core';
import { CourseProgress } from '../../../models/course-progress.model';

@Component({
  selector: 'app-course-progress-sidebar',
  standalone: true,
  templateUrl: './course-progress-sidebar.component.html',
  styleUrl: './course-progress-sidebar.component.scss',
})
export class CourseProgressSidebarComponent {
  readonly progress = input.required<CourseProgress>();
  readonly totalSteps = input.required<number>();
  readonly resetRequested = output<void>();

  readonly completedCount = computed(() => this.progress().completedStepKeys.length);

  readonly percentage = computed(() => {
    const total = this.totalSteps();
    if (total === 0) return 0;
    return Math.round((this.completedCount() / total) * 100);
  });

  readonly formattedTimeSpent = computed(() => {
    const mins = this.progress().timeSpentMinutes;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  });

  readonly ringCircumference = 2 * Math.PI * 36;
  readonly ringDashOffset = computed(
    () => this.ringCircumference - (this.percentage() / 100) * this.ringCircumference
  );
}
