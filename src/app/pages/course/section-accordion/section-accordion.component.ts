import { Component, input, output, signal, computed } from '@angular/core';
import { CourseSection } from '../../../models/course.model';
import { CourseProgress, StepStatus } from '../../../models/course-progress.model';
import { StepItemComponent } from '../step-item/step-item.component';

@Component({
  selector: 'app-section-accordion',
  standalone: true,
  imports: [StepItemComponent],
  templateUrl: './section-accordion.component.html',
  styleUrl: './section-accordion.component.scss',
})
export class SectionAccordionComponent {
  readonly section = input.required<CourseSection>();
  readonly progress = input.required<CourseProgress>();
  readonly initiallyExpanded = input<boolean>(false);

  readonly toggleComplete = output<string>();
  readonly selectStep = output<string>();

  readonly expanded = signal<boolean>(false);

  ngOnInit(): void {
    this.expanded.set(this.initiallyExpanded());
  }

  readonly sectionStepKeys = computed(() => {
    const sec = this.section();
    const keys: string[] = [];
    for (const sub of sec.subsections ?? []) {
      if (sub.steps && sub.steps.length > 0) {
        for (const step of sub.steps) {
          keys.push(`${sec.id}:${sub.id}:${step.stepNumber}`);
        }
      } else {
        keys.push(`${sec.id}:${sub.id}`);
      }
    }
    return keys;
  });

  readonly completedCount = computed(() => {
    const completed = new Set(this.progress().completedStepKeys);
    return this.sectionStepKeys().filter((k) => completed.has(k)).length;
  });

  readonly completionPercentage = computed(() => {
    const total = this.sectionStepKeys().length;
    if (total === 0) return 0;
    return Math.round((this.completedCount() / total) * 100);
  });

  getStepKey(subsectionId: string, stepNumber?: number): string {
    const secId = this.section().id;
    return stepNumber !== undefined ? `${secId}:${subsectionId}:${stepNumber}` : `${secId}:${subsectionId}`;
  }

  getStepStatus(stepKey: string): StepStatus {
    const prog = this.progress();
    if (prog.completedStepKeys.includes(stepKey)) return 'completed';
    if (prog.currentStepKey === stepKey) return 'current';
    return 'available';
  }

  toggleExpand(): void {
    this.expanded.update((v) => !v);
  }
}
