import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'bienvenida',
    pathMatch: 'full',
  },
  {
    path: 'bienvenida',
    loadComponent: () =>
      import('./pages/bienvenida/bienvenida').then((module) => module.Bienvenida),
  },
  {
    path: 'auth',
    loadComponent: () => import('./pages/auth/auth').then((module) => module.Auth),
    loadChildren: () => import('./pages/auth/auth.routes').then((routes) => routes.authRoutes),
  },
  {
    path: 'sobre-mi',
    loadComponent: () => import('./pages/sobre-mi/sobre-mi').then((module) => module.SobreMi),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/error/error').then((module) => module.Error),
  },
];
