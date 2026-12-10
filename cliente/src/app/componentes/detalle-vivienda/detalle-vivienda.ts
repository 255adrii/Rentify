import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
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
export class DetalleVivienda implements OnInit, OnDestroy {
  private servicio = inject(ViviendasService);
  private ruta = inject(ActivatedRoute);
  private router = inject(Router);
  private carrito = inject(CarritoService);
  sesion = inject(SesionService);
  vivienda = signal<Vivienda | null>(null);
  error = signal('');

  private consulta?: Subscription;

  ngOnInit() {
    // paramMap vuelve a emitir si se abre otra vivienda sin salir del detalle.
    this.ruta.paramMap.subscribe((parametros) => {
      this.cargarVivienda(Number(parametros.get('id')));
    });
  }

  private cargarVivienda(id: number) {
    this.consulta?.unsubscribe();
    this.vivienda.set(null);
    this.error.set('');
    this.consulta = this.servicio.obtener(id).subscribe({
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
