import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CabecalhoPagina } from '../../../compartilhado/componentes/cabecalho-pagina/cabecalho-pagina';
import { EstadoVazio } from '../../../compartilhado/componentes/estado-vazio/estado-vazio';
import { ModalConfirmacao } from '../../../compartilhado/componentes/modal-confirmacao/modal-confirmacao';
import { imagemSegura, usarImagemReserva } from '../../../compartilhado/utils/imagem';
import { Categoria, FiltrosProduto, Produto } from '../../../core/models/api.models';
import { CategoriasService } from '../../../categorias/servicos/categorias.service';
import { ProdutosService } from '../../servicos/produtos.service';

@Component({
  selector: 'app-produtos',
  imports: [CurrencyPipe, FormsModule, RouterLink, CabecalhoPagina, EstadoVazio, ModalConfirmacao],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css'
})
export class Produtos implements OnInit {
  readonly produtos = signal<Produto[]>([]);
  readonly categorias = signal<Categoria[]>([]);
  readonly carregando = signal(true);
  readonly produtoParaExcluir = signal<Produto | null>(null);

  filtros: FiltrosProduto = {
    busca: '',
    categoriaId: '',
    precoMin: null,
    precoMax: null
  };

  produtosFiltrados(): Produto[] {
    const busca = this.filtros.busca.trim().toLowerCase();

    return this.produtos().filter((produto) => {
      const correspondeBusca =
        !busca ||
        produto.title.toLowerCase().includes(busca) ||
        produto.description.toLowerCase().includes(busca);
      const correspondeCategoria =
        !this.filtros.categoriaId || String(produto.category?.id) === this.filtros.categoriaId;
      const correspondeMin = this.filtros.precoMin === null || produto.price >= this.filtros.precoMin;
      const correspondeMax = this.filtros.precoMax === null || produto.price <= this.filtros.precoMax;

      return correspondeBusca && correspondeCategoria && correspondeMin && correspondeMax;
    });
  }

  constructor(
    private readonly produtosService: ProdutosService,
    private readonly categoriasService: CategoriasService
  ) {}

  ngOnInit(): void {
    this.carregarDados();
  }

  carregarDados(): void {
    this.carregando.set(true);
    this.produtosService.listar().subscribe({
      next: (produtos) => {
        this.produtos.set(produtos);
        this.carregando.set(false);
      },
      error: () => this.carregando.set(false)
    });

    this.categoriasService.listar().subscribe((categorias) => this.categorias.set(categorias));
  }

  limparFiltros(): void {
    this.filtros = { busca: '', categoriaId: '', precoMin: null, precoMax: null };
  }

  imagem(produto: Produto): string {
    return imagemSegura(produto.images);
  }

  erroImagem(evento: Event): void {
    usarImagemReserva(evento);
  }

  solicitarExclusao(produto: Produto): void {
    this.produtoParaExcluir.set(produto);
  }

  confirmarExclusao(): void {
    const produto = this.produtoParaExcluir();
    if (!produto) {
      return;
    }

    this.produtos.set(this.produtos().filter((item) => item.id !== produto.id));
    this.produtoParaExcluir.set(null);
  }
}
