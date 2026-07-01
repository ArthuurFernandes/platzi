import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Produto } from '../../core/models/api.models';

const API_URL = 'https://api.escuelajs.co/api/v1/products';

@Injectable({ providedIn: 'root' })
export class ProdutosService {
  constructor(private readonly http: HttpClient) {}

  listar(limite = 48): Observable<Produto[]> {
    const params = new HttpParams().set('offset', 0).set('limit', limite);
    return this.http.get<Produto[]>(API_URL, { params });
  }

  buscarPorId(id: number): Observable<Produto> {
    return this.http.get<Produto>(`${API_URL}/${id}`);
  }
}
