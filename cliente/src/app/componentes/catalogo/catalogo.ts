import { Component } from '@angular/core';
import { VIVIENDAS } from '../../datos/viviendas';

@Component({
  imports: [],
  selector: 'app-catalogo',
  styleUrl: './catalogo.scss',
  templateUrl: './catalogo.html',
})
export class Catalogo {
  viviendas = VIVIENDAS;
}
