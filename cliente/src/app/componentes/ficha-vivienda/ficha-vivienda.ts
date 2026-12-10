import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vivienda } from '../../modelos/vivienda';
import { CarritoService } from '../../servicios/carrito';

@Component({
  imports: [RouterLink],
  selector: 'app-ficha-vivienda',
  styleUrl: './ficha-vivienda.scss',
  templateUrl: './ficha-vivienda.html',
})
export class FichaVivienda {
  @Input({ required: true }) vivienda!: Vivienda;
  carrito = inject(CarritoService);
}
