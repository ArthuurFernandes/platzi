import { Routes } from '@angular/router';
import { Login } from './autenticacao/login/login';
import { Painel } from './layout/painel/painel';
import { Produtos } from './produtos/paginas/produtos/produtos';
import { ProdutoFormulario } from './produtos/paginas/produto-formulario/produto-formulario';
import { Categorias } from './categorias/paginas/categorias/categorias';
import { CategoriaFormulario } from './categorias/paginas/categoria-formulario/categoria-formulario';
import { authGuard } from './core/guards/auth.guard';
import { alteracoesPendentesGuard } from './core/guards/alteracoes-pendentes.guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: '',
    component: Painel,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'produtos', pathMatch: 'full' },
      { path: 'produtos', component: Produtos },
      {
        path: 'produtos/novo',
        component: ProdutoFormulario,
        canDeactivate: [alteracoesPendentesGuard]
      },
      {
        path: 'produtos/editar/:id',
        component: ProdutoFormulario,
        canDeactivate: [alteracoesPendentesGuard]
      },
      { path: 'categorias', component: Categorias },
      {
        path: 'categorias/nova',
        component: CategoriaFormulario,
        canDeactivate: [alteracoesPendentesGuard]
      },
      {
        path: 'categorias/editar/:id',
        component: CategoriaFormulario,
        canDeactivate: [alteracoesPendentesGuard]
      }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
