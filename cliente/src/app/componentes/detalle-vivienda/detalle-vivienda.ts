import { Component, inject, Input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Vivienda } from '../../modelos/vivienda';
import { CarritoService } from '../../servicios/carrito';
import { SesionService } from '../../servicios/sesion';
import { ViviendasService } from '../../servicios/viviendas';
import { mensajeError } from '../../servicios/mensaje-error';

@Component({
  imports: [RouterLink],
  selector: 'app-detalle-vivienda',
  styleUrl: './detalle-vivienda.scss',
  templateUrl: './detalle-vivienda.html',
})
export class DetalleVivienda {
  private servicio = inject(ViviendasService);
  private router = inject(Router);
  private carrito = inject(CarritoService);
  sesion = inject(SesionService);
  vivienda = signal<Vivienda | null>(null);
  error = signal('');

  private consulta?: Subscription;

  // Angular pasa aquí el :id de la ruta, también al cambiar de una vivienda a otra.
  @Input() set id(valor: string) {
    this.consulta?.unsubscribe();
    this.vivienda.set(null);
    this.error.set('');
    this.consulta = this.servicio.obtener(Number(valor)).subscribe({
      next: (vivienda) => this.vivienda.set(vivienda),
      error: (fallo) => this.error.set(mensajeError(fallo)),
    });
  }

  ngOnDestroy() {
    this.consulta?.unsubscribe();
  }

  eliminar(id: number) {
    if (!this.sesion.esAdmin() || !window.confirm('¿Quieres eliminar esta vivienda?')) return;
    this.servicio.eliminar(id).subscribe({
      next: () => {
        this.carrito.quitar(id);
        this.router.navigate(['/']);
      },
      error: (fallo) => this.error.set(mensajeError(fallo)),
    });
  }
}
