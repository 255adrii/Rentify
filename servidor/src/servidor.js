import express from 'express';
import rutasViviendas from './rutas/rutasViviendas.js';
import rutasAlquileres from './rutas/rutasAlquileres.js';
import rutasUsuarios from './rutas/rutasUsuarios.js';
import { login, registrar } from './controladores/usuarios.js';
import { ErrorApi } from './http.js';

const app = express();
app.enable('strict routing');
app.enable('case sensitive routing');
app.use(
  express.json({
    limit: '32kb',
    type: (req) => req.method === 'POST' || req.method === 'PUT',
  }),
);

app.use((req, res, next) => {
  if ((req.method === 'POST' || req.method === 'PUT') && (!req.body || Array.isArray(req.body))) {
    return res.status(400).json({ mensaje: 'Se esperaba un objeto JSON.' });
  }
  next();
});

app.post('/api/registro', registrar);
app.post('/api/login', login);

// Cada recurso tiene una URL de colección y otra para un registro concreto.
app.use('/api/viviendas', rutasViviendas);
app.use('/api/alquileres', rutasAlquileres);
app.use('/api/usuarios', rutasUsuarios);

app.use((req, res) => res.status(404).json({ mensaje: 'Ruta no encontrada.' }));

app.use((error, req, res, next) => {
  if (error instanceof ErrorApi) return res.status(error.estado).json({ mensaje: error.message });
  // SQLite devuelve este código al borrar un registro que aún tiene alquileres.
  if (error.errcode === 787) {
    return res.status(409).json({ mensaje: 'Elimina antes los alquileres asociados.' });
  }
  if (error.type === 'entity.too.large') {
    return res.status(413).json({ mensaje: 'Los datos enviados son demasiado grandes.' });
  }
  // Tanto un JSON mal formado como un valor que no sea un objeto reciben el mismo mensaje.
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ mensaje: 'Se esperaba un objeto JSON.' });
  }
  res.status(500).json({ mensaje: 'Error interno de la API.' });
});

const puerto = Number(process.env.PORT || 3000);
const servidor = app.listen(puerto, '127.0.0.1', () => {
  console.log('Rentify API en http://127.0.0.1:' + servidor.address().port);
});
