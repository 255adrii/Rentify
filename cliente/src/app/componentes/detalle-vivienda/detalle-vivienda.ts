import { VIVIENDAS } from './../../datos/viviendas';
import { Component, inject } from '@angular/core';
import { ActivatedRoute,RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-detalle-vivienda',
  styleUrl: './detalle-vivienda.scss',
  templateUrl: './detalle-vivienda.html',
})
export class DetalleVivienda {
  private ruta = inject(ActivatedRoute);

  id = Number(this.ruta.snapshot.paramMap.get('id'));
  vivienda = VIVIENDAS.find(vivienda => vivienda.id === this.id);
}
