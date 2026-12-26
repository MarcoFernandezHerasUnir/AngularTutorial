import { httpResource } from '@angular/common/http';
import { Component, computed, inject, input, OnInit, output, signal } from '@angular/core';
import { Course, CourseSection, CourseStep } from '../../models/course.model';
import { HeroBannerComponent } from './components/hero-banner/hero-banner.component';
import { CourseObjectivesComponent } from './components/course-objectives/course-objectives.component';
import { CourseStructureComponent } from './components/course-structure/course-structure.component';
import { Router } from '@angular/router';

@Component({
  imports: [HeroBannerComponent, CourseObjectivesComponent, CourseStructureComponent],
  selector: 'app-landing',
  styleUrl: './landing.css',
  templateUrl: './landing.html',
})
export class Landing {

  private readonly router = inject(Router);
  protected readonly title = signal('AngularTutorial');
  course = httpResource<Course>(() => 'data/curso-angular-22.json');  

  totalSteps = computed(() => {
    const sections = this.course.value()?.sections ?? [];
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
    for (const section of this.course.value()?.sections ?? []) {
      if (section.objectives) {
        objectives.push(...section.objectives);
      }
    }
    return objectives.slice(0, 4);
  });

  previewStep = computed<CourseStep | null>(() => {
    for (const section of this.course.value()?.sections ?? []) {
      for (const sub of section.subsections ?? []) {
        const stepWithCode = sub.steps?.find((s) => !!s.codeBlock);
        if (stepWithCode) {
          return stepWithCode;
        }
      }
    }
    return null;
  });

  firstSectionSlug = computed(() => this.course.value()?.sections?.[0]?.slug ?? '');

  scrollToStructure(): void {
    const el = document.getElementById('course-structure');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  onStartTutorial() {
    this.router.navigate(['/curso', this.course.value()?.courseId])
  }

  onSectionSelected(section: CourseSection) : void {
    console.info(section);
  }
}
