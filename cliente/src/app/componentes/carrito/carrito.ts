import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CarritoService } from '../../servicios/carrito';
import { ViviendasService } from '../../servicios/viviendas';
import { Vivienda } from '../../modelos/vivienda';
import { mensajeError } from '../../servicios/mensaje-error';

@Component({
  selector: 'app-carrito',
  imports: [RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.scss',
})
export class Carrito {
  carrito = inject(CarritoService);
  private servicio = inject(ViviendasService);
  private viviendas = signal<Vivienda[] | null>(null);
  seleccionadas = computed(() =>
    this.viviendas()?.filter((casa) => this.carrito.ids().includes(casa.id)),
  );
  error = signal('');

  ngOnInit() {
    this.servicio.listar().subscribe({
      next: (lista) => {
        this.viviendas.set(lista);
        const idsDisponibles = lista.map((vivienda) => vivienda.id);
        this.carrito.conservarExistentes(idsDisponibles);
      },
      error: (fallo) => this.error.set(mensajeError(fallo)),
    });
  }
}
