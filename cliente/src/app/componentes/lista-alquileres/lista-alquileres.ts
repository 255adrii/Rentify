import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Alquiler } from '../../modelos/alquiler';
import { AlquileresService } from '../../servicios/alquileres';
import { SesionService } from '../../servicios/sesion';
import { mensajeError } from '../../servicios/mensaje-error';
import { Criterios, Filtro } from '../filtro/filtro';

@Component({
  selector: 'app-lista-alquileres',
  imports: [Filtro, RouterLink],
  templateUrl: './lista-alquileres.html',
  styleUrl: './lista-alquileres.scss',
})
export class ListaAlquileres {
  private servicio = inject(AlquileresService);
  sesion = inject(SesionService);
  alquileres = signal<Alquiler[] | null>(null);
  error = signal('');
  criterios = signal<Criterios>({ texto: '', orden: '' });
  opciones = [
    { valor: 'entrada', etiqueta: 'Fecha de entrada (ascendente)' },
    { valor: 'menor', etiqueta: 'Menor importe' },
    { valor: 'mayor', etiqueta: 'Mayor importe' },
  ];

  visibles = computed(() => {
    const { texto, orden } = this.criterios();
    const alquileres = this.alquileres() ?? [];
    const lista = alquileres.filter((alquiler) => {
      const campos = [alquiler.vivienda, alquiler.cliente, alquiler.entrada, alquiler.salida];
      return campos.join(' ').toLowerCase().includes(texto);
    });
    if (orden === 'entrada') lista.sort((a, b) => a.entrada.localeCompare(b.entrada));
    if (orden === 'menor') lista.sort((a, b) => a.total - b.total);
    if (orden === 'mayor') lista.sort((a, b) => b.total - a.total);
    return lista;
  });

  ngOnInit() {
    const usuario = this.sesion.usuario();
    if (!usuario) return;
    const filtroUsuario = this.sesion.esAdmin() ? undefined : usuario.id;
    this.servicio.listar(filtroUsuario).subscribe({
      next: (alquileres) => this.alquileres.set(alquileres),
      error: (fallo) => this.error.set(mensajeError(fallo)),
    });
  }

  eliminar(id: number) {
    if (!window.confirm('¿Quieres eliminar este alquiler?')) return;
    this.servicio.eliminar(id).subscribe({
      next: () => {
        this.alquileres.update((lista) => lista?.filter((alquiler) => alquiler.id !== id) ?? null);
        this.error.set('');
      },
      error: (fallo) => this.error.set(mensajeError(fallo)),
    });
  }
}
