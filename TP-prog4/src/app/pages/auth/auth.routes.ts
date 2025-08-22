import { Routes } from '@angular/router';

export const authRoutes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login').then((module) => module.Login),
  },
  {
    path: 'registro',
    loadComponent: () => import('./registro/registro').then((module) => module.Registro),
  },
];
