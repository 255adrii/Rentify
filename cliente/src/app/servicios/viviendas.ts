import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Vivienda } from '../modelos/vivienda';

@Injectable({ providedIn: 'root' })
export class ViviendasService {
  private http = inject(HttpClient);
  private url = '/api/viviendas';

  listar() {
    return this.http.get<Vivienda[]>(this.url);
  }

  obtener(id: number) {
    return this.http.get<Vivienda>(this.url + '/' + id);
  }

  crear(datos: Omit<Vivienda, 'id'>) {
    return this.http.post<Vivienda>(this.url, datos);
  }

  editar(id: number, datos: Omit<Vivienda, 'id'>) {
    return this.http.put<Vivienda>(this.url + '/' + id, datos);
  }

  eliminar(id: number) {
    return this.http.delete<void>(this.url + '/' + id);
  }
}
