import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface Criterios {
  texto: string;
  orden: string;
}

@Component({
  selector: 'app-filtro',
  templateUrl: './filtro.html',
  styleUrl: './filtro.scss',
})
export class Filtro {
  @Input({ required: true }) opciones: { valor: string; etiqueta: string }[] = [];
  @Output() cambio = new EventEmitter<Criterios>();

  avisar(texto: string, orden: string) {
    this.cambio.emit({ texto: texto.trim().toLowerCase(), orden });
  }
}
