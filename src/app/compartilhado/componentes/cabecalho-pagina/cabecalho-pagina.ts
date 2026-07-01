import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cabecalho-pagina',
  imports: [RouterLink],
  templateUrl: './cabecalho-pagina.html',
  styleUrl: './cabecalho-pagina.css'
})
export class CabecalhoPagina {
  readonly titulo = input.required<string>();
  readonly subtitulo = input.required<string>();
  readonly textoAcao = input<string>();
  readonly rotaAcao = input<string | unknown[]>();
}
