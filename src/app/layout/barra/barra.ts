import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AutenticacaoService } from '../../autenticacao/servicos/autenticacao.service';

@Component({
  selector: 'app-barra',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './barra.html',
  styleUrl: './barra.css'
})
export class Barra {
  constructor(
    private readonly auth: AutenticacaoService,
    private readonly router: Router
  ) {}

  sair(): void {
    this.auth.sair();
    this.router.navigate(['/login']);
  }
}
