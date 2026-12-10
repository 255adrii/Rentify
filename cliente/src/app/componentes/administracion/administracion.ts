import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-administracion',
  imports: [RouterLink],
  template: `
    <h2>Administración</h2>
    <ul class="enlaces-panel">
      <li><a class="tarjeta" routerLink="/">Gestionar viviendas</a></li>
      <li><a class="tarjeta" routerLink="/alquileres">Gestionar todos los alquileres</a></li>
      <li><a class="tarjeta" routerLink="/admin/usuarios">Gestionar usuarios</a></li>
    </ul>
  `,
})
export class Administracion {}
