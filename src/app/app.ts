import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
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
  
}
