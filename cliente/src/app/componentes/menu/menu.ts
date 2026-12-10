import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { SesionService } from '../../servicios/sesion';
import { CarritoService } from '../../servicios/carrito';

@Component({
  selector: 'app-menu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu {
  sesion = inject(SesionService);
  carrito = inject(CarritoService);
  private router = inject(Router);

  salir() {
    this.sesion.cerrar();
    this.router.navigate(['/login']);
  }
}
