import * as usuarios from '../datos/usuarios.js';
import { coincideClave, guardarClave } from '../datos/contrasenas.js';
import { ErrorApi, exigirRegistro } from '../http.js';

export const listar = usuarios.listar;

export function obtener(id) {
  return exigirRegistro(usuarios.buscar(id), 'Usuario no encontrado.');
}

function datosPersonales(datos, id) {
  const nombre = typeof datos.nombre === 'string' ? datos.nombre.trim() : '';
  const email = typeof datos.email === 'string' ? datos.email.trim().toLowerCase() : '';
  if (!nombre || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new ErrorApi(400, 'Introduce un nombre y un correo válido.');
  }
  const existente = usuarios.porEmail(email);
  if (existente && existente.id !== id) throw new ErrorApi(409, 'El correo ya está registrado.');
  return { nombre, email };
}

function comprobarRol(rol) {
  if (rol !== 'normal' && rol !== 'admin') throw new ErrorApi(400, 'Perfil desconocido.');
}

export function crear(datos) {
  const rol = datos.rol === undefined ? 'normal' : datos.rol;
  const { nombre, email } = datosPersonales(datos);
  comprobarRol(rol);
  if (typeof datos.clave !== 'string' || datos.clave.length < 6) {
    throw new ErrorApi(400, 'La contraseña debe tener al menos 6 caracteres.');
  }
  return usuarios.crear(nombre, email, guardarClave(datos.clave), rol);
}

export function login(datos) {
  const email = typeof datos.email === 'string' ? datos.email.trim().toLowerCase() : '';
  const usuario = usuarios.porEmail(email);
  if (!usuario || typeof datos.clave !== 'string' || !coincideClave(datos.clave, usuario.clave)) {
    throw new ErrorApi(401, 'El correo o la contraseña son incorrectos.');
  }
  return obtener(usuario.id);
}

function conservarAdministrador(usuario) {
  if (usuario.rol === 'admin' && usuarios.contarAdmins() === 1) {
    throw new ErrorApi(409, 'Debe quedar al menos un administrador.');
  }
}

export function editar(id, datos) {
  const usuario = obtener(id);
  const { nombre, email } = datosPersonales(datos, id);
  const rol = datos.rol ?? usuario.rol;
  comprobarRol(rol);
  if (rol !== usuario.rol) conservarAdministrador(usuario);
  return usuarios.editar(id, nombre, email, rol);
}

export function eliminar(id) {
  conservarAdministrador(obtener(id));
  usuarios.eliminar(id);
}
