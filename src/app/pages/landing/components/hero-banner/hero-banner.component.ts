import { Component, input, output } from '@angular/core';
import { Course, CourseStep } from '../../../../models/course.model';
// import { HeroPreviewMockupComponent } from '../hero-preview-mockup/hero-preview-mockup.component';

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  // imports: [HeroPreviewMockupComponent],
  templateUrl: './hero-banner.component.html',
  styleUrl: './hero-banner.component.css',
})
export class HeroBannerComponent {
  course = input.required<Course>();
  totalSteps = input<number>(0);
  previewStep = input<CourseStep | null>(null);

  startTutorial = output<void>();
  viewSyllabus = output<void>();
}
