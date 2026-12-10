import { computed, inject, Injectable, signal } from '@angular/core';
import { Usuario } from '../modelos/usuario';
import { CarritoService } from './carrito';
import { leerSesion } from './almacenamiento-sesion';

@Injectable({ providedIn: 'root' })
export class SesionService {
  private carrito = inject(CarritoService);
  private actual = signal(leerSesion<Usuario | null>('rentify.usuario', null));
  readonly usuario = this.actual.asReadonly();
  readonly esAdmin = computed(() => this.usuario()?.rol === 'admin');

  guardar(usuario: Usuario) {
    if (this.usuario()?.id !== usuario.id) this.carrito.vaciar();
    this.actual.set(usuario);
    sessionStorage.setItem('rentify.usuario', JSON.stringify(usuario));
  }

  cerrar() {
    this.actual.set(null);
    sessionStorage.removeItem('rentify.usuario');
    this.carrito.vaciar();
  }
}
