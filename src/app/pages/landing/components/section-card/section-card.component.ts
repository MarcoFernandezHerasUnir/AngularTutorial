import { Component, input, output } from '@angular/core';
import { CourseSection } from '../../../../models/course.model';


@Component({
  selector: 'app-section-card',
  standalone: true,
  templateUrl: './section-card.component.html',
  styleUrl: './section-card.component.css',
})
export class SectionCardComponent {
  section = input.required<CourseSection>();
  stepCount = input<number>(0);
  durationMinutes = input<number | null>(null);

  selected = output<void>();
}
