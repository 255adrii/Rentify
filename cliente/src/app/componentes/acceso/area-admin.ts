import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SesionService } from '../../servicios/sesion';

@Component({
  selector: 'app-area-admin',
  imports: [RouterLink, RouterOutlet],
  template: `
    @if (sesion.esAdmin()) {
      <router-outlet />
    } @else {
      <p class="aviso">Esta sección requiere el perfil de administrador.</p>
      <a routerLink="/dashboard">Volver al inicio</a>
    }
  `,
})
export class AreaAdmin {
  sesion = inject(SesionService);
}
