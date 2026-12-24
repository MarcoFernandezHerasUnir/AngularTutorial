import { Component, input } from '@angular/core';
import { ObjectiveCardComponent } from '../objective-card/objective-card.component';

@Component({
  selector: 'app-course-objectives',
  standalone: true,
  imports: [ObjectiveCardComponent],
  templateUrl: './course-objectives.component.html',
  styleUrl: './course-objectives.component.css',
})
export class CourseObjectivesComponent {
  frameworkName = input.required<string>();
  frameworkVersion = input.required<string>();
  objectives = input<{ title: string; description: string }[]>([]);
}
