import { createServer } from 'node:http';
import * as viviendas from './controladores/viviendas.js';
import * as alquileres from './controladores/alquileres.js';
import * as usuarios from './controladores/usuarios.js';
import { leerJson, ErrorApi } from './http.js';

const controladores = { viviendas, alquileres, usuarios };

// Cada recurso tiene una URL de colección y otra para un registro concreto.
function resolver(metodo, url, datos) {
  if (metodo === 'POST' && url.pathname === '/api/login') return usuarios.login(datos);
  if (metodo === 'POST' && url.pathname === '/api/registro') {
    return usuarios.crear({ ...datos, rol: 'normal' });
  }

  const partes = url.pathname.split('/');
  const recurso = partes[2];
  if (partes[1] !== 'api' || !Object.hasOwn(controladores, recurso) || partes.length > 4) {
    throw new ErrorApi(404, 'Ruta no encontrada.');
  }
  const textoId = partes[3];
  if (textoId !== undefined && !/^[1-9]\d*$/.test(textoId)) {
    throw new ErrorApi(404, 'Identificador no válido.');
  }
  const id = textoId === undefined ? null : Number(textoId);
  const controlador = controladores[recurso];

  if (metodo === 'GET') {
    if (id !== null) return controlador.obtener(id);
    if (recurso === 'alquileres') return alquileres.listar(url.searchParams.get('usuarioId'));
    return controlador.listar();
  }
  if (metodo === 'POST' && id === null) {
    return controlador.crear(datos);
  }
  if (metodo === 'PUT' && id !== null) {
    return controlador.editar(id, datos);
  }
  if (metodo === 'DELETE' && id !== null) {
    controlador.eliminar(id);
    return;
  }
  throw new ErrorApi(405, 'Método no permitido para esta ruta.');
}

const servidor = createServer(async (peticion, respuesta) => {
  respuesta.setHeader('Content-Type', 'application/json; charset=utf-8');
  try {
    const metodo = peticion.method;
    const url = new URL(peticion.url, 'http://localhost');
    const datos = metodo === 'POST' || metodo === 'PUT' ? await leerJson(peticion) : {};
    const resultado = resolver(metodo, url, datos);
    if (metodo === 'DELETE') respuesta.statusCode = 204;
    else if (metodo === 'POST' && url.pathname !== '/api/login') respuesta.statusCode = 201;
    respuesta.end(JSON.stringify(resultado));
  } catch (error) {
    // SQLite devuelve este código al borrar un registro que aún tiene alquileres.
    if (error.errcode === 787) {
      respuesta.statusCode = 409;
      respuesta.end(JSON.stringify({ mensaje: 'Elimina antes los alquileres asociados.' }));
      return;
    }
    respuesta.statusCode = error.estado ?? 500;
    const mensaje = error.estado ? error.message : 'Error interno de la API.';
    respuesta.end(JSON.stringify({ mensaje }));
  }
});

const puerto = Number(process.env.PORT || 3000);
servidor.listen(puerto, '127.0.0.1', () => {
  console.log('Rentify API en http://127.0.0.1:' + servidor.address().port);
});
