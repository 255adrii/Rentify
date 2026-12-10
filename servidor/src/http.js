export class ErrorApi extends Error {
  constructor(estado, mensaje) {
    super(mensaje);
    this.estado = estado;
  }
}

export function exigirRegistro(registro, mensaje) {
  if (!registro) throw new ErrorApi(404, mensaje);
  return registro;
}

export function comprobarId(req, res, next, id) {
  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(404).json({ mensaje: 'Identificador no válido.' });
  }
  next();
}

export function metodoNoPermitido(req, res) {
  res.status(405).json({ mensaje: 'Método no permitido para esta ruta.' });
}
