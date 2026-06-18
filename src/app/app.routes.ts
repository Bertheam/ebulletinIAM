import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'folder/dashboard',
    pathMatch: 'full',
  },
  {
    path: 'folder/:id',
    loadComponent: () =>
      import('./folder/folder.page').then((m) => m.FolderPage),
  },
  {
    path: 'grades',
    loadComponent: () => import('./pages/grades/grades.page').then((m) => m.GradesPage),
  },
  {
    path: 'grades/:id',
    loadComponent: () => import('./pages/grades/grades.page').then((m) => m.GradeDetailPage),
  },
  {
    path: 'subjects',
    loadComponent: () => import('./pages/subjects/subjects.page').then((m) => m.SubjectsPage),
  },
  {
    path: 'subjects/:id',
    loadComponent: () => import('./pages/subjects/subjects.page').then((m) => m.SubjectDetailPage),
  },
  {
    path: 'students',
    loadComponent: () => import('./pages/students/students.page').then((m) => m.StudentsPage),
  },
  {
    path: 'students/:id',
    loadComponent: () => import('./pages/students/students.page').then((m) => m.StudentDetailPage),
  },
  {
    path: 'report-card',
    loadComponent: () => import('./pages/report-card/report-card.page').then((m) => m.ReportCardPage),
  },
  {
    path: 'report-card/:id',
    loadComponent: () => import('./pages/report-card/report-card.page').then((m) => m.ReportCardDetailPage),
  },
  {
    path: 'movies',
    loadComponent: () => import('./pages/movies/movies.page').then((m) => m.MoviesPage),
  },
  {
    path: 'movies/:id',
    loadComponent: () => import('./pages/movies/movies.page').then((m) => m.MovieDetailPage),
  },
  {
    path: 'user',
    loadComponent: () => import('./pages/user/user.page').then((m) => m.UserPage),
  },
  {
    path: 'user/:id',
    loadComponent: () => import('./pages/user/user.page').then((m) => m.UserDetailPage),
  },
];
