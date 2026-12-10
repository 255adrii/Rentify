export type Rol = 'normal' | 'admin';

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: Rol;
}

export interface DatosPerfil {
  nombre: string;
  email: string;
  rol?: Rol;
}

export interface DatosRegistro extends DatosPerfil {
  clave: string;
}
