import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vivienda } from '../../modelos/vivienda';
import { ViviendasService } from '../../servicios/viviendas';
import { SesionService } from '../../servicios/sesion';
import { mensajeError } from '../../servicios/mensaje-error';
import { FichaVivienda } from '../ficha-vivienda/ficha-vivienda';
import { Criterios, Filtro } from '../filtro/filtro';

@Component({
  selector: 'app-catalogo',
  imports: [FichaVivienda, RouterLink, Filtro],
  styleUrl: './catalogo.scss',
  templateUrl: './catalogo.html',
})
export class Catalogo {
  private servicio = inject(ViviendasService);
  sesion = inject(SesionService);
  viviendas = signal<Vivienda[] | null>(null);
  error = signal('');
  criterios = signal<Criterios>({ texto: '', orden: '' });
  opciones = [
    { valor: 'titulo', etiqueta: 'Título (A–Z)' },
    { valor: 'menor', etiqueta: 'Menor precio' },
    { valor: 'mayor', etiqueta: 'Mayor precio' },
  ];

  visibles = computed(() => {
    const { texto, orden } = this.criterios();
    const viviendas = this.viviendas() ?? [];
    const lista = viviendas.filter((vivienda) => {
      const descripcion = vivienda.titulo + ' ' + vivienda.ciudad;
      return descripcion.toLowerCase().includes(texto);
    });
    if (orden === 'titulo') lista.sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
    if (orden === 'menor') lista.sort((a, b) => a.precioPorNoche - b.precioPorNoche);
    if (orden === 'mayor') lista.sort((a, b) => b.precioPorNoche - a.precioPorNoche);
    return lista;
  });

  ngOnInit() {
    this.servicio.listar().subscribe({
      next: (viviendas) => this.viviendas.set(viviendas),
      error: (fallo) => this.error.set(mensajeError(fallo)),
    });
  }
}
