import { bd } from './bd.js';

const consulta = `
  SELECT a.*, v.titulo AS vivienda, u.nombre AS cliente,
         ROUND((julianday(a.salida) - julianday(a.entrada)) * a.precioPorNoche, 2) AS total
  FROM alquileres a
  JOIN viviendas v ON v.id = a.viviendaId
  JOIN usuarios u ON u.id = a.usuarioId`;

export function listar(usuarioId) {
  if (usuarioId !== null) {
    return bd.prepare(consulta + ' WHERE a.usuarioId = ? ORDER BY a.id').all(usuarioId);
  }
  return bd.prepare(consulta + ' ORDER BY a.id').all();
}

export function buscar(id) {
  return bd.prepare(consulta + ' WHERE a.id = ?').get(id);
}

export function hayCruce(viviendaId, entrada, salida, idActual) {
  // Al editar, se excluye el propio alquiler de la búsqueda.
  const sql = `
    SELECT id FROM alquileres
    WHERE viviendaId = ? AND entrada < ? AND salida > ? AND id != ?
  `;
  return bd.prepare(sql).get(viviendaId, salida, entrada, idActual);
}

export function crear(datos, precio) {
  const { usuarioId, viviendaId, entrada, salida } = datos;
  const sql = `
    INSERT INTO alquileres (usuarioId, viviendaId, entrada, salida, precioPorNoche)
    VALUES (?, ?, ?, ?, ?)
  `;
  const fila = bd.prepare(sql).run(usuarioId, viviendaId, entrada, salida, precio);
  return buscar(fila.lastInsertRowid);
}

export function editar(id, datos, precio) {
  const { usuarioId, viviendaId, entrada, salida } = datos;
  const sql = `
    UPDATE alquileres SET usuarioId = ?, viviendaId = ?, entrada = ?, salida = ?, precioPorNoche = ?
    WHERE id = ?
  `;
  bd.prepare(sql).run(usuarioId, viviendaId, entrada, salida, precio, id);
  return buscar(id);
}

export function eliminar(id) {
  bd.prepare('DELETE FROM alquileres WHERE id = ?').run(id);
}
