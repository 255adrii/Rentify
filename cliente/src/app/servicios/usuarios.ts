import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DatosPerfil, DatosRegistro, Usuario } from '../modelos/usuario';

@Injectable({ providedIn: 'root' })
export class UsuariosService {
  private http = inject(HttpClient);
  private url = '/api/usuarios';

  login(email: string, clave: string): Observable<Usuario> {
    return this.http.post<Usuario>('/api/login', { email, clave });
  }

  registrar(datos: DatosRegistro): Observable<Usuario> {
    return this.http.post<Usuario>('/api/registro', datos);
  }

  listar(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.url);
  }

  obtener(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(this.url + '/' + id);
  }

  crear(datos: DatosRegistro): Observable<Usuario> {
    return this.http.post<Usuario>(this.url, datos);
  }

  editar(id: number, datos: DatosPerfil): Observable<Usuario> {
    return this.http.put<Usuario>(this.url + '/' + id, datos);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(this.url + '/' + id);
  }
}
