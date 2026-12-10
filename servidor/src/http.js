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

export async function leerJson(peticion) {
  const partes = [];
  let longitud = 0;
  for await (const parte of peticion) {
    longitud += parte.length;
    if (longitud > 32_768) throw new ErrorApi(413, 'Los datos enviados son demasiado grandes.');
    partes.push(parte);
  }
  try {
    const datos = JSON.parse(Buffer.concat(partes).toString('utf8'));
    if (datos && typeof datos === 'object' && !Array.isArray(datos)) return datos;
  } catch {
    // Tanto un JSON mal formado como un valor que no sea un objeto reciben el mismo mensaje.
  }
  throw new ErrorApi(400, 'Se esperaba un objeto JSON.');
}
