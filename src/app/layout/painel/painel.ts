import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Barra } from '../barra/barra';

@Component({
  selector: 'app-painel',
  imports: [RouterOutlet, Barra],
  templateUrl: './painel.html',
  styleUrl: './painel.css'
})
export class Painel {}
