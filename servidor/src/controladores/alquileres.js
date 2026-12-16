import * as alquileres from '../datos/alquileres.js';
import * as usuarios from '../datos/usuarios.js';
import * as viviendas from '../datos/viviendas.js';
import { ErrorApi, exigirRegistro } from '../http.js';

export function listar(req, res) {
  const filtro = req.query.usuarioId;
  const usuarioId = Array.isArray(filtro) ? filtro[0] : filtro;
  res.json(alquileres.listar(usuarioId ?? null));
}

export function obtener(req, res) {
  res.json(buscarRegistro(Number(req.params.id)));
}

function buscarRegistro(id) {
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
    throw new ErrorApi(
      400,
      'La salida debe ser posterior a la entrada y ambas fechas deben existir.',
    );
  }
  if (alquileres.hayCruce(viviendaId, entrada, salida, idActual)) {
    throw new ErrorApi(409, 'La vivienda ya está alquilada durante esas fechas.');
  }
  return vivienda;
}

export function crear(req, res) {
  const datos = req.body;
  const vivienda = comprobarReserva(datos);
  res.status(201).json(alquileres.crear(datos, vivienda.precioPorNoche));
}

export function editar(req, res) {
  const id = Number(req.params.id);
  const datos = req.body;
  const reserva = buscarRegistro(id);
  const vivienda = comprobarReserva(datos, id);
  // Si solo cambian las fechas, se mantiene el precio que se contrató.
  let precio = reserva.precioPorNoche;
  if (vivienda.id !== reserva.viviendaId) {
    precio = vivienda.precioPorNoche;
  }
  res.json(alquileres.editar(id, datos, precio));
}

export function eliminar(req, res) {
  const id = Number(req.params.id);
  buscarRegistro(id);
  alquileres.eliminar(id);
  res.status(204).end();
}
