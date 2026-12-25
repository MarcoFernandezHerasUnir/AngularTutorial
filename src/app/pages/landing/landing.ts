import { httpResource } from '@angular/common/http';
import { Component, computed, input, OnInit, output, signal } from '@angular/core';
import { Course, CourseSection, CourseStep } from '../../models/course.model';
import { HeroBannerComponent } from './components/hero-banner/hero-banner.component';
import { CourseObjectivesComponent } from './components/course-objectives/course-objectives.component';
import { CourseStructureComponent } from './components/course-structure/course-structure.component';

@Component({
  imports: [HeroBannerComponent, CourseObjectivesComponent, CourseStructureComponent],
  selector: 'app-landing',
  styleUrl: './landing.css',
  templateUrl: './landing.html',
})
export class Landing {
  course = input.required<Course>();

  startTutorial = output<void>();
  selectSection = output<CourseSection>();
  goToStep = output<{ sectionSlug: string; stepNumber: number }>();

  totalSteps = computed(() => {
    const sections = this.course().sections ?? [];
    return sections.reduce((total, section) => {
      const subSteps = (section.subsections ?? []).reduce(
        (subTotal, sub) => subTotal + (sub.steps?.length ?? 0),
        0
      );
      return total + subSteps;
    }, 0);
  });

  featuredObjectives = computed(() => {
    const objectives: { title: string; description: string }[] = [];
    for (const section of this.course().sections ?? []) {
      if (section.objectives) {
        objectives.push(...section.objectives);
      }
    }
    return objectives.slice(0, 4);
  });

  previewStep = computed<CourseStep | null>(() => {
    for (const section of this.course().sections ?? []) {
      for (const sub of section.subsections ?? []) {
        const stepWithCode = sub.steps?.find((s) => !!s.codeBlock);
        if (stepWithCode) {
          return stepWithCode;
        }
      }
    }
    return null;
  });

  firstSectionSlug = computed(() => this.course().sections?.[0]?.slug ?? '');

  scrollToStructure(): void {
    const el = document.getElementById('course-structure');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  onStartFirstStep(): void {
    this.goToStep.emit({
      sectionSlug: this.firstSectionSlug(),
      stepNumber: 1,
    });
  }
}
