import * as usuarios from '../datos/usuarios.js';
import { coincideClave, guardarClave } from '../datos/contrasenas.js';
import { ErrorApi, exigirRegistro } from '../http.js';

export function listar(req, res) {
  res.json(usuarios.listar());
}

export function obtener(req, res) {
  res.json(buscarRegistro(Number(req.params.id)));
}

function buscarRegistro(id) {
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

function crearCuenta(datos) {
  const { rol = 'normal' } = datos;
  const { nombre, email } = datosPersonales(datos);
  comprobarRol(rol);
  if (typeof datos.clave !== 'string' || datos.clave.length < 6) {
    throw new ErrorApi(400, 'La contraseña debe tener al menos 6 caracteres.');
  }
  return usuarios.crear(nombre, email, guardarClave(datos.clave), rol);
}

export function login(req, res) {
  const datos = req.body;
  const email = typeof datos.email === 'string' ? datos.email.trim().toLowerCase() : '';
  const usuario = usuarios.porEmail(email);
  if (!usuario || typeof datos.clave !== 'string' || !coincideClave(datos.clave, usuario.clave)) {
    throw new ErrorApi(401, 'El correo o la contraseña son incorrectos.');
  }
  // El cliente solo necesita los datos del perfil.
  const { id, nombre, rol } = usuario;
  res.json({ id, nombre, email: usuario.email, rol });
}

function conservarAdministrador(usuario) {
  if (usuario.rol === 'admin' && usuarios.contarAdmins() === 1) {
    throw new ErrorApi(409, 'Debe quedar al menos un administrador.');
  }
}

export function editar(req, res) {
  const id = Number(req.params.id);
  const datos = req.body;
  const usuario = buscarRegistro(id);
  const { nombre, email } = datosPersonales(datos, id);
  const rol = datos.rol ?? usuario.rol;
  comprobarRol(rol);
  if (rol !== usuario.rol) conservarAdministrador(usuario);
  res.json(usuarios.editar(id, nombre, email, rol));
}

export function eliminar(req, res) {
  const id = Number(req.params.id);
  conservarAdministrador(buscarRegistro(id));
  usuarios.eliminar(id);
  res.status(204).end();
}

export function crear(req, res) {
  res.status(201).json(crearCuenta(req.body));
}

export function registrar(req, res) {
  const usuario = crearCuenta({ ...req.body, rol: 'normal' });
  res.status(201).json(usuario);
}
