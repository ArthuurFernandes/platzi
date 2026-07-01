import { CanDeactivateFn } from '@angular/router';

export interface PodeTerAlteracoesPendentes {
  temAlteracoesPendentes: () => boolean;
}

export const alteracoesPendentesGuard: CanDeactivateFn<PodeTerAlteracoesPendentes> = (component) => {
  if (!component.temAlteracoesPendentes()) {
    return true;
  }

  return confirm('Existem alterações não salvas neste formulário. Deseja sair mesmo assim?');
};
