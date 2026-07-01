import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AutenticacaoService } from '../../autenticacao/servicos/autenticacao.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AutenticacaoService);
  const router = inject(Router);

  if (auth.estaLogado()) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
