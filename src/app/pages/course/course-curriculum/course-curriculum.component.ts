import { Component, input, output } from '@angular/core';
import { Course } from '../../../models/course.model';
import { CourseProgress } from '../../../models/course-progress.model';
import { SectionAccordionComponent } from '../section-accordion/section-accordion.component';

@Component({
  selector: 'app-course-curriculum',
  standalone: true,
  imports: [SectionAccordionComponent],
  templateUrl: './course-curriculum.component.html',
  styleUrl: './course-curriculum.component.scss',
})
export class CourseCurriculumComponent {
  readonly course = input.required<Course>();
  readonly progress = input.required<CourseProgress>();
  readonly totalSteps = input.required<number>();

  readonly toggleComplete = output<string>();
  readonly selectStep = output<string>();
}
