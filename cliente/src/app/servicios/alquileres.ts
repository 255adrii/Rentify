import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Alquiler, DatosAlquiler } from '../modelos/alquiler';

@Injectable({ providedIn: 'root' })
export class AlquileresService {
  private http = inject(HttpClient);
  private url = '/api/alquileres';

  listar(usuarioId?: number) {
    const url = usuarioId === undefined ? this.url : this.url + '?usuarioId=' + usuarioId;
    return this.http.get<Alquiler[]>(url);
  }

  obtener(id: number) {
    return this.http.get<Alquiler>(this.url + '/' + id);
  }

  crear(datos: DatosAlquiler) {
    return this.http.post<Alquiler>(this.url, datos);
  }

  editar(id: number, datos: DatosAlquiler) {
    return this.http.put<Alquiler>(this.url + '/' + id, datos);
  }

  eliminar(id: number) {
    return this.http.delete<void>(this.url + '/' + id);
  }
}
