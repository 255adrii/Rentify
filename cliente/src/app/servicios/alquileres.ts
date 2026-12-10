import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Alquiler, DatosAlquiler } from '../modelos/alquiler';

@Injectable({ providedIn: 'root' })
export class AlquileresService {
  private http = inject(HttpClient);
  private url = '/api/alquileres';

  listar(usuarioId?: number): Observable<Alquiler[]> {
    const url = usuarioId === undefined ? this.url : this.url + '?usuarioId=' + usuarioId;
    return this.http.get<Alquiler[]>(url);
  }

  obtener(id: number): Observable<Alquiler> {
    return this.http.get<Alquiler>(this.url + '/' + id);
  }

  crear(datos: DatosAlquiler): Observable<Alquiler> {
    return this.http.post<Alquiler>(this.url, datos);
  }

  editar(id: number, datos: DatosAlquiler): Observable<Alquiler> {
    return this.http.put<Alquiler>(this.url + '/' + id, datos);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(this.url + '/' + id);
  }
}
