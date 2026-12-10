import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SesionService } from '../../servicios/sesion';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  template: `
    <h2>Panel de inicio</h2>
    <p>Hola, {{ sesion.usuario()?.nombre }}.</p>
    <ul class="enlaces-panel">
      <li><a class="tarjeta" routerLink="/">Explorar las viviendas</a></li>
      <li><a class="tarjeta" routerLink="/alquileres">Consultar alquileres</a></li>
      @if (sesion.esAdmin()) {
        <li><a class="tarjeta" routerLink="/admin">Gestionar las tablas</a></li>
      }
    </ul>
  `,
})
export class Dashboard {
  sesion = inject(SesionService);
}
