import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DatosPerfil, DatosRegistro, Usuario } from '../modelos/usuario';

@Injectable({ providedIn: 'root' })
export class UsuariosService {
  private http = inject(HttpClient);
  private url = '/api/usuarios';

  login(email: string, clave: string) {
    return this.http.post<Usuario>('/api/login', { email, clave });
  }

  registrar(datos: DatosRegistro) {
    return this.http.post<Usuario>('/api/registro', datos);
  }

  listar() {
    return this.http.get<Usuario[]>(this.url);
  }

  obtener(id: number) {
    return this.http.get<Usuario>(this.url + '/' + id);
  }

  crear(datos: DatosRegistro) {
    return this.http.post<Usuario>(this.url, datos);
  }

  editar(id: number, datos: DatosPerfil) {
    return this.http.put<Usuario>(this.url + '/' + id, datos);
  }

  eliminar(id: number) {
    return this.http.delete<void>(this.url + '/' + id);
  }
}
