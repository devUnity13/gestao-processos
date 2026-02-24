import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'processos',
    loadComponent: () => import('./pages/process-list/process-list.component').then(m => m.ProcessListComponent)
  },
  {
    path: 'processos/:id',
    loadComponent: () => import('./pages/process-viewer/process-viewer.component').then(m => m.ProcessViewerComponent)
  },
  { path: '**', redirectTo: 'dashboard' }
];
