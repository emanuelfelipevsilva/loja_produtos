import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { ProdutoComponent } from './produto/produto';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'produto/:id', component: ProdutoComponent },
  { path: '**', redirectTo: '' }
];