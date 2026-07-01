import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Categoria } from '../../core/models/api.models';

const API_URL = 'https://api.escuelajs.co/api/v1/categories';

@Injectable({ providedIn: 'root' })
export class CategoriasService {
  constructor(private readonly http: HttpClient) {}

  listar(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(API_URL);
  }

  buscarPorId(id: number): Observable<Categoria> {
    return this.http.get<Categoria>(`${API_URL}/${id}`);
  }
}
