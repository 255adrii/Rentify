import { bd } from './bd.js';

const camposPublicos = 'SELECT id, nombre, email, rol FROM usuarios';

export function listar() {
  return bd.prepare(camposPublicos + ' ORDER BY id').all();
}

export function buscar(id) {
  return bd.prepare(camposPublicos + ' WHERE id = ?').get(id);
}

export function porEmail(email) {
  return bd.prepare('SELECT * FROM usuarios WHERE email = ?').get(email);
}

export function crear(nombre, email, clave, rol) {
  const fila = bd
    .prepare('INSERT INTO usuarios (nombre, email, clave, rol) VALUES (?, ?, ?, ?)')
    .run(nombre, email, clave, rol);
  return buscar(fila.lastInsertRowid);
}

export function editar(id, nombre, email, rol) {
  bd.prepare('UPDATE usuarios SET nombre = ?, email = ?, rol = ? WHERE id = ?').run(
    nombre,
    email,
    rol,
    id,
  );
  return buscar(id);
}

export function contarAdmins() {
  return bd.prepare("SELECT COUNT(*) AS cantidad FROM usuarios WHERE rol = 'admin'").get().cantidad;
}

export function eliminar(id) {
  bd.prepare('DELETE FROM usuarios WHERE id = ?').run(id);
}
