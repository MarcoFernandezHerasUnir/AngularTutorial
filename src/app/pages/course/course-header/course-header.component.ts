import { Component, input, output, computed } from '@angular/core';
import { Course } from '../../../models/course.model';
import { CourseProgress, FlattenedStep } from '../../../models/course-progress.model';

@Component({
  selector: 'app-course-header',
  standalone: true,
  templateUrl: './course-header.component.html',
  styleUrl: './course-header.component.scss',
})
export class CourseHeaderComponent {
  readonly course = input.required<Course>();
  readonly progress = input.required<CourseProgress>();
  readonly totalSteps = input.required<number>();
  readonly nextStep = input<FlattenedStep | null>(null);

  readonly continueLearning = output<string>();

  readonly formattedDuration = computed(() => {
    const mins = this.course().metadata.estimatedDurationMinutes;
    const hours = mins / 60;
    return hours >= 1 ? `${hours.toFixed(1).replace(/\.0$/, '')} Horas` : `${mins} min`;
  });

  onContinue(): void {
    const target = this.nextStep()?.key ?? this.progress().currentStepKey;
    if (target) {
      this.continueLearning.emit(target);
    }
  }
}
