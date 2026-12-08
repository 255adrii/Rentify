import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FichaVivienda } from './componentes/ficha-vivienda/ficha-vivienda';

@Component({
  imports: [RouterOutlet,FichaVivienda],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('cliente');
  viviendas = [
    { id: 1, titulo: 'Casa rural en Zamora', ciudad: 'Zamora', precioPorNoche: 80 },
    { id: 2, titulo: 'Apartamento en Móstoles', ciudad: 'Móstoles', precioPorNoche: 95 }
  ];
}
