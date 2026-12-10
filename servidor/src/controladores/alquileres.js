import * as alquileres from '../datos/alquileres.js';
import * as usuarios from '../datos/usuarios.js';
import * as viviendas from '../datos/viviendas.js';
import { ErrorApi, exigirRegistro } from '../http.js';

export const listar = alquileres.listar;

export function obtener(id) {
  return exigirRegistro(alquileres.buscar(id), 'Alquiler no encontrado.');
}

function fechaValida(valor) {
  if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
  const fecha = new Date(valor);
  return Number.isFinite(fecha.getTime()) && fecha.toISOString().slice(0, 10) === valor;
}

function comprobarReserva(datos, idActual = 0) {
  const { usuarioId, viviendaId, entrada, salida } = datos;
  if (!Number.isInteger(usuarioId) || !Number.isInteger(viviendaId)) {
    throw new ErrorApi(400, 'Selecciona un usuario y una vivienda.');
  }
  exigirRegistro(usuarios.buscar(usuarioId), 'Usuario no encontrado.');
  const vivienda = exigirRegistro(viviendas.buscar(viviendaId), 'Vivienda no encontrada.');
  if (!fechaValida(entrada) || !fechaValida(salida) || entrada >= salida) {
    throw new ErrorApi(400, 'La salida debe ser posterior a la entrada y ambas fechas deben existir.');
  }
  if (alquileres.hayCruce(viviendaId, entrada, salida, idActual)) {
    throw new ErrorApi(409, 'La vivienda ya está alquilada durante esas fechas.');
  }
  return vivienda;
}

export function crear(datos) {
  const vivienda = comprobarReserva(datos);
  return alquileres.crear(datos, vivienda.precioPorNoche);
}

export function editar(id, datos) {
  const reserva = obtener(id);
  const vivienda = comprobarReserva(datos, id);
  // Si solo cambian las fechas, se mantiene el precio que se contrató.
  const precio = vivienda.id === reserva.viviendaId ? reserva.precioPorNoche : vivienda.precioPorNoche;
  return alquileres.editar(id, datos, precio);
}

export function eliminar(id) {
  obtener(id);
  alquileres.eliminar(id);
}
