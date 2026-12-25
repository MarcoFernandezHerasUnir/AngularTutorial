import { Component, input, output } from '@angular/core';
import { CourseSection } from '../../../../models/course.model';
import { SectionCardComponent } from '../section-card/section-card.component';

@Component({
  selector: 'app-course-structure',
  standalone: true,
  imports: [SectionCardComponent],
  templateUrl: './course-structure.component.html',
  styleUrl: './course-structure.component.css',
})
export class CourseStructureComponent {
  sections = input<CourseSection[]>([]);
  totalSteps = input<number>(0);
  estimatedDurationMinutes = input<number>(0);

  sectionSelected = output<CourseSection>();

  getStepCount(section: CourseSection): number {
    return (section.subsections ?? []).reduce(
      (sum, sub) => sum + (sub.steps?.length ?? 0),
      0
    );
  }
}
