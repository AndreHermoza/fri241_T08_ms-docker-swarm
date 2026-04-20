import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'health',
    title: 'Sistema - Health',
    loadComponent: () => 
      import('./feature/health/health').then(m => m.Health)
  },
  {
    path: 'status',
    title: 'Sistema - Status',
    loadComponent: () => 
      import('./feature/status/status').then(m => m.Status)
  },
  {
    path: 'users',
    title: 'Sistema - Usuarios',
    loadComponent: () => 
      import('./feature/user-list/user-list').then(m => m.UserList)
  },
  {
    path: '',
    redirectTo: 'health',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'health'
  }
];