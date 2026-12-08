import { Component, Input } from '@angular/core';
import { Vivienda } from '../../modelos/vivienda';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-ficha-vivienda',
  styleUrl: './ficha-vivienda.scss',
  templateUrl: './ficha-vivienda.html',
})
export class FichaVivienda {
  @Input({ required: true }) vivienda!: Vivienda;
}
