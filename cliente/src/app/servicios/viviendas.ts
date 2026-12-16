import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DatosVivienda, Vivienda } from '../modelos/vivienda';

@Injectable({ providedIn: 'root' })
export class ViviendasService {
  private http = inject(HttpClient);
  private url = '/api/viviendas';

  listar(): Observable<Vivienda[]> {
    return this.http.get<Vivienda[]>(this.url);
  }

  obtener(id: number): Observable<Vivienda> {
    return this.http.get<Vivienda>(this.url + '/' + id);
  }

  crear(datos: DatosVivienda): Observable<Vivienda> {
    return this.http.post<Vivienda>(this.url, datos);
  }

  editar(id: number, datos: DatosVivienda): Observable<Vivienda> {
    return this.http.put<Vivienda>(this.url + '/' + id, datos);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(this.url + '/' + id);
  }
}
