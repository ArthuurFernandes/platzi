import { Component, input } from '@angular/core';

@Component({
  selector: 'app-estado-vazio',
  templateUrl: './estado-vazio.html',
  styleUrl: './estado-vazio.css'
})
export class EstadoVazio {
  readonly titulo = input.required<string>();
  readonly mensagem = input.required<string>();
}
