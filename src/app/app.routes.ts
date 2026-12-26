import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Course } from './models/course.model';

export const routes: Routes = [

    {
        path: 'curso/:courseId',
        loadComponent: () =>
        import('./pages/course/course-overview-page.component').then((m) => m.CourseOverviewPageComponent),
        resolve: {
            course: (route: ActivatedRouteSnapshot) => {
                const http = inject(HttpClient);
                console.log('getting course')
                return http.get<Course>('data/curso-angular-22.json');
            },
        },
        title: 'Plan de Estudios',
    },
    {
        path: '',
        loadComponent: () =>
        import('./pages/landing/landing').then((m) => m.Landing),
        pathMatch: 'full',
    }
];
