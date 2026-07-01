import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CabecalhoPagina } from '../../../compartilhado/componentes/cabecalho-pagina/cabecalho-pagina';
import { Categoria } from '../../../core/models/api.models';
import { PodeTerAlteracoesPendentes } from '../../../core/guards/alteracoes-pendentes.guard';
import { CategoriasService } from '../../../categorias/servicos/categorias.service';
import { ProdutosService } from '../../servicos/produtos.service';

interface ProdutoForm {
  titulo: string;
  preco: number | null;
  categoriaId: number | null;
  descricao: string;
  imagem: string;
}

@Component({
  selector: 'app-produto-formulario',
  imports: [FormsModule, RouterLink, CabecalhoPagina],
  templateUrl: './produto-formulario.html',
  styleUrl: './produto-formulario.css'
})
export class ProdutoFormulario implements OnInit, PodeTerAlteracoesPendentes {
  categorias: Categoria[] = [];
  salvo = false;
  modoEdicao = false;
  carregando = false;

  formulario: ProdutoForm = {
    titulo: '',
    preco: null,
    categoriaId: null,
    descricao: '',
    imagem: ''
  };

  private valorInicial = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly produtosService: ProdutosService,
    private readonly categoriasService: CategoriasService
  ) {}

  ngOnInit(): void {
    this.categoriasService.listar().subscribe((categorias) => (this.categorias = categorias));

    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.modoEdicao = Boolean(id);

    if (this.modoEdicao) {
      this.carregando = true;
      this.produtosService.buscarPorId(id).subscribe({
        next: (produto) => {
          this.formulario = {
            titulo: produto.title,
            preco: produto.price,
            categoriaId: produto.category.id,
            descricao: produto.description,
            imagem: produto.images?.[0] || ''
          };
          this.marcarComoInicial();
          this.carregando = false;
        },
        error: () => {
          this.carregando = false;
          this.marcarComoInicial();
        }
      });
    } else {
      this.marcarComoInicial();
    }
  }

  salvar(): void {
    this.salvo = true;
    this.marcarComoInicial();
    this.router.navigate(['/produtos']);
  }

  temAlteracoesPendentes(): boolean {
    return !this.salvo && JSON.stringify(this.formulario) !== this.valorInicial;
  }

  private marcarComoInicial(): void {
    this.valorInicial = JSON.stringify(this.formulario);
  }
}
