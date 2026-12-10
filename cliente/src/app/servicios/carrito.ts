import { computed, Injectable, signal } from '@angular/core';
import { leerSesion } from './almacenamiento-sesion';

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private seleccion = signal(leerSesion<number[]>('rentify.carrito', []));
  readonly ids = this.seleccion.asReadonly();
  readonly cantidad = computed(() => this.ids().length);

  agregar(id: number) {
    if (!this.ids().includes(id)) this.guardar([...this.ids(), id]);
  }

  quitar(id: number) {
    this.guardar(this.ids().filter((actual) => actual !== id));
  }

  conservarExistentes(existentes: number[]) {
    this.guardar(this.ids().filter((id) => existentes.includes(id)));
  }

  vaciar() {
    this.guardar([]);
  }

  private guardar(ids: number[]) {
    this.seleccion.set(ids);
    sessionStorage.setItem('rentify.carrito', JSON.stringify(ids));
  }
}
