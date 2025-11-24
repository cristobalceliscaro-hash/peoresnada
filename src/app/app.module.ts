import { Routes } from '@angular/router';

import { ListadoPage } from './pages/listado/listado.page';
import { CrearPage } from './pages/crear/crear.page';

export const routes: Routes = [
  { path: '', redirectTo: 'listado', pathMatch: 'full' },
  { path: 'listado', loadComponent: () => import('./pages/listado/listado.page').then(m => m.ListadoPage) },
  { path: 'crear', loadComponent: () => import('./pages/crear/crear.page').then(m => m.CrearPage) },
];