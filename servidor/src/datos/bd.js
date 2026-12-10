import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { guardarClave } from './contrasenas.js';

const carpeta = new URL('../../datos/', import.meta.url);
mkdirSync(carpeta, { recursive: true });
const archivo = fileURLToPath(new URL('rentify.sqlite', carpeta));
export const bd = new DatabaseSync(process.env.RENTIFY_BD || archivo);
bd.exec('PRAGMA foreign_keys = ON');

// La semilla se carga solo al crear la base, incluso si luego se borran todas las viviendas.
if (!bd.prepare("SELECT name FROM sqlite_master WHERE name = 'usuarios'").get()) {
  bd.exec(`
    BEGIN;
    CREATE TABLE usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      clave TEXT NOT NULL,
      rol TEXT NOT NULL CHECK (rol IN ('normal', 'admin'))
    );
    CREATE TABLE viviendas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      ciudad TEXT NOT NULL,
      precioPorNoche REAL NOT NULL CHECK (precioPorNoche > 0)
    );
    CREATE TABLE alquileres (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuarioId INTEGER NOT NULL REFERENCES usuarios(id),
      viviendaId INTEGER NOT NULL REFERENCES viviendas(id),
      entrada TEXT NOT NULL,
      salida TEXT NOT NULL,
      precioPorNoche REAL NOT NULL
    );
    INSERT INTO viviendas (titulo, ciudad, precioPorNoche) VALUES
      ('Casa rural en Zamora', 'Zamora', 80),
      ('Apartamento en Móstoles', 'Móstoles', 95);
  `);
  bd.prepare('INSERT INTO usuarios (nombre, email, clave, rol) VALUES (?, ?, ?, ?)').run(
    'Administración',
    'admin@rentify.local',
    guardarClave('RentifyDemo1'),
    'admin',
  );
  bd.exec('COMMIT');
}
