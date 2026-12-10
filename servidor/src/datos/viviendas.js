import { bd } from './bd.js';

export function listar() {
  return bd.prepare('SELECT * FROM viviendas ORDER BY id').all();
}

export function buscar(id) {
  return bd.prepare('SELECT * FROM viviendas WHERE id = ?').get(id);
}

export function crear(titulo, ciudad, precio) {
  const fila = bd
    .prepare('INSERT INTO viviendas (titulo, ciudad, precioPorNoche) VALUES (?, ?, ?)')
    .run(titulo, ciudad, precio);
  return buscar(fila.lastInsertRowid);
}

export function editar(id, titulo, ciudad, precio) {
  bd.prepare('UPDATE viviendas SET titulo = ?, ciudad = ?, precioPorNoche = ? WHERE id = ?').run(
    titulo,
    ciudad,
    precio,
    id,
  );
  return buscar(id);
}

export function eliminar(id) {
  bd.prepare('DELETE FROM viviendas WHERE id = ?').run(id);
}
