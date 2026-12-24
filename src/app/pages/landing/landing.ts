import { httpResource } from '@angular/common/http';
import { Component } from '@angular/core';
import { Course } from '../../models/course.model';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [JsonPipe],
  selector: 'app-landing',
  styleUrl: './landing.css',
  templateUrl: './landing.html',
})
export class Landing {
  curso = httpResource<Course>(() => '/data/curso-angular-22.json');  
}
