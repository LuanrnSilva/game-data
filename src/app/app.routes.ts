import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'listar',
    loadComponent: () => import('./pages/listar/listar.page').then(m => m.ListarPage),
  },
  {
    path: 'detalhes/:appid',
    loadComponent: () => import('./pages/detalhes/detalhes.page').then(m => m.DetalhesPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
