import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AutenticacaoService } from '../../autenticacao/servicos/autenticacao.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AutenticacaoService).token();

  if (!token) {
    return next(req);
  }

  return next(
    req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    })
  );
};
