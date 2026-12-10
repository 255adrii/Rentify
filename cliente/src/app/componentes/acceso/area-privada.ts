import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SesionService } from '../../servicios/sesion';
import { Login } from '../login/login';

@Component({
  selector: 'app-area-privada',
  imports: [RouterOutlet, Login],
  template: `
    @if (sesion.usuario()) {
      <router-outlet />
    } @else {
      <app-login />
    }
  `,
})
export class AreaPrivada {
  sesion = inject(SesionService);
}
