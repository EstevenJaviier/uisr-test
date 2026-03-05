import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: 'login', 
    loadComponent: () => import('./features/login/login.component').then(m => m.LoginComponent) 
  },
  { 
    path: 'expediente/:id', 
    loadComponent: () => import('./features/expediente-detail/expediente-detail.component').then(m => m.ExpedienteDetailComponent) 
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
