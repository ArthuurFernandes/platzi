import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AutenticacaoService } from '../servicos/autenticacao.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = 'admin@mail.com';
  senha = 'admin123';
  carregando = false;
  erro = '';

  constructor(
    private readonly auth: AutenticacaoService,
    private readonly router: Router
  ) {}

  entrar(): void {
    this.erro = '';
    this.carregando = true;

    this.auth.login(this.email, this.senha).subscribe({
      next: () => this.router.navigate(['/produtos']),
      error: () => {
        this.erro = 'Não foi possível autenticar. Confira o e-mail e a senha.';
        this.carregando = false;
      }
    });
  }
}
