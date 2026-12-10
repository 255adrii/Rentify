import * as viviendas from '../datos/viviendas.js';
import { ErrorApi, exigirRegistro } from '../http.js';

export const listar = viviendas.listar;

export function obtener(id) {
  return exigirRegistro(viviendas.buscar(id), 'Vivienda no encontrada.');
}

function datosVivienda(datos) {
  const titulo = typeof datos.titulo === 'string' ? datos.titulo.trim() : '';
  const ciudad = typeof datos.ciudad === 'string' ? datos.ciudad.trim() : '';
  const precio = datos.precioPorNoche;
  if (!titulo || !ciudad || !Number.isFinite(precio) || precio < 0.01) {
    throw new ErrorApi(400, 'Completa el título, la ciudad y un precio positivo.');
  }
  return { titulo, ciudad, precio };
}

export function crear(datos) {
  const { titulo, ciudad, precio } = datosVivienda(datos);
  return viviendas.crear(titulo, ciudad, precio);
}

export function editar(id, datos) {
  obtener(id);
  const { titulo, ciudad, precio } = datosVivienda(datos);
  return viviendas.editar(id, titulo, ciudad, precio);
}

export function eliminar(id) {
  obtener(id);
  viviendas.eliminar(id);
}
