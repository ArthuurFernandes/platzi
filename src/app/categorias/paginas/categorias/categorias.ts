import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CabecalhoPagina } from '../../../compartilhado/componentes/cabecalho-pagina/cabecalho-pagina';
import { EstadoVazio } from '../../../compartilhado/componentes/estado-vazio/estado-vazio';
import { ModalConfirmacao } from '../../../compartilhado/componentes/modal-confirmacao/modal-confirmacao';
import { imagemSegura, usarImagemReserva } from '../../../compartilhado/utils/imagem';
import { Categoria, FiltrosCategoria } from '../../../core/models/api.models';
import { CategoriasService } from '../../servicos/categorias.service';

@Component({
  selector: 'app-categorias',
  imports: [FormsModule, RouterLink, CabecalhoPagina, EstadoVazio, ModalConfirmacao],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css'
})
export class Categorias implements OnInit {
  readonly categorias = signal<Categoria[]>([]);
  readonly carregando = signal(true);
  readonly categoriaParaExcluir = signal<Categoria | null>(null);

  filtros: FiltrosCategoria = {
    busca: '',
    somenteComImagem: false
  };

  categoriasFiltradas(): Categoria[] {
    const busca = this.filtros.busca.trim().toLowerCase();

    return this.categorias().filter((categoria) => {
      const correspondeBusca = !busca || categoria.name.toLowerCase().includes(busca);
      const correspondeImagem = !this.filtros.somenteComImagem || Boolean(categoria.image);
      return correspondeBusca && correspondeImagem;
    });
  }

  constructor(private readonly categoriasService: CategoriasService) {}

  ngOnInit(): void {
    this.categoriasService.listar().subscribe({
      next: (categorias) => {
        this.categorias.set(categorias);
        this.carregando.set(false);
      },
      error: () => this.carregando.set(false)
    });
  }

  imagem(categoria: Categoria): string {
    return imagemSegura(categoria.image);
  }

  erroImagem(evento: Event): void {
    usarImagemReserva(evento);
  }

  limparFiltros(): void {
    this.filtros = { busca: '', somenteComImagem: false };
  }

  confirmarExclusao(): void {
    const categoria = this.categoriaParaExcluir();
    if (!categoria) {
      return;
    }

    this.categorias.set(this.categorias().filter((item) => item.id !== categoria.id));
    this.categoriaParaExcluir.set(null);
  }
}
