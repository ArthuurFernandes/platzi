import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { LoginResposta, Usuario } from '../../core/models/api.models';

const API_URL = 'https://api.escuelajs.co/api/v1';
const TOKEN_KEY = 'platzi_access_token';
const REFRESH_TOKEN_KEY = 'platzi_refresh_token';

@Injectable({ providedIn: 'root' })
export class AutenticacaoService {
  private readonly tokenAtual = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  readonly estaLogado = computed(() => Boolean(this.tokenAtual()));

  constructor(private readonly http: HttpClient) {}

  login(email: string, password: string): Observable<LoginResposta> {
    return this.http.post<LoginResposta>(`${API_URL}/auth/login`, { email, password }).pipe(
      tap((resposta) => this.salvarSessao(resposta))
    );
  }

  perfil(): Observable<Usuario> {
    return this.http.get<Usuario>(`${API_URL}/auth/profile`);
  }

  token(): string | null {
    return this.tokenAtual();
  }

  sair(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    this.tokenAtual.set(null);
  }

  private salvarSessao(resposta: LoginResposta): void {
    localStorage.setItem(TOKEN_KEY, resposta.access_token);
    localStorage.setItem(REFRESH_TOKEN_KEY, resposta.refresh_token);
    this.tokenAtual.set(resposta.access_token);
  }
}
