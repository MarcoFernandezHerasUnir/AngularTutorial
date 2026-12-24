import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Landing } from './pages/landing/landing';
import { httpResource } from '@angular/common/http';
import { Course, CourseSection } from './models/course.model';

@Component({
  imports: [RouterOutlet, Landing],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('AngularTutorial');
  curso = httpResource<Course>(() => '/data/curso-angular-22.json');

  irAlPaso($event: { sectionSlug: string; stepNumber: number; }) {
    throw new Error('Method not implemented.');
  }
  abrirSeccion($event: CourseSection) {
    throw new Error('Method not implemented.');
  }
  empezar() {
    throw new Error('Method not implemented.');
  }
}
