import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CabecalhoPagina } from '../../../compartilhado/componentes/cabecalho-pagina/cabecalho-pagina';
import { PodeTerAlteracoesPendentes } from '../../../core/guards/alteracoes-pendentes.guard';
import { CategoriasService } from '../../servicos/categorias.service';

interface CategoriaForm {
  nome: string;
  imagem: string;
  destaque: boolean;
}

@Component({
  selector: 'app-categoria-formulario',
  imports: [FormsModule, RouterLink, CabecalhoPagina],
  templateUrl: './categoria-formulario.html',
  styleUrl: './categoria-formulario.css'
})
export class CategoriaFormulario implements OnInit, PodeTerAlteracoesPendentes {
  modoEdicao = false;
  salvo = false;
  carregando = false;

  formulario: CategoriaForm = {
    nome: '',
    imagem: '',
    destaque: false
  };

  private valorInicial = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly categoriasService: CategoriasService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.modoEdicao = Boolean(id);

    if (this.modoEdicao) {
      this.carregando = true;
      this.categoriasService.buscarPorId(id).subscribe({
        next: (categoria) => {
          this.formulario = {
            nome: categoria.name,
            imagem: categoria.image,
            destaque: false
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
    this.router.navigate(['/categorias']);
  }

  temAlteracoesPendentes(): boolean {
    return !this.salvo && JSON.stringify(this.formulario) !== this.valorInicial;
  }

  private marcarComoInicial(): void {
    this.valorInicial = JSON.stringify(this.formulario);
  }
}
