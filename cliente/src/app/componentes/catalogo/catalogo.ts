import { Component } from '@angular/core';
import { VIVIENDAS } from '../../datos/viviendas';
import { FichaVivienda } from '../ficha-vivienda/ficha-vivienda';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FichaVivienda, RouterLink],
  selector: 'app-catalogo',
  styleUrl: './catalogo.scss',
  templateUrl: './catalogo.html',
})

export class Catalogo {
  viviendas = VIVIENDAS;
}
