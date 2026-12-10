import * as viviendas from '../datos/viviendas.js';
import { ErrorApi, exigirRegistro } from '../http.js';

export function listar(req, res) {
  res.json(viviendas.listar());
}

export function obtener(req, res) {
  res.json(buscarRegistro(Number(req.params.id)));
}

function buscarRegistro(id) {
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

export function crear(req, res) {
  const datos = req.body;
  const { titulo, ciudad, precio } = datosVivienda(datos);
  res.status(201).json(viviendas.crear(titulo, ciudad, precio));
}

export function editar(req, res) {
  const id = Number(req.params.id);
  const datos = req.body;
  buscarRegistro(id);
  const { titulo, ciudad, precio } = datosVivienda(datos);
  res.json(viviendas.editar(id, titulo, ciudad, precio));
}

export function eliminar(req, res) {
  const id = Number(req.params.id);
  buscarRegistro(id);
  viviendas.eliminar(id);
  res.status(204).end();
}
