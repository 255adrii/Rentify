export function leerSesion<T>(clave: string, valorInicial: T): T {
  const guardado = sessionStorage.getItem(clave);
  if (guardado === null) return valorInicial;

  try {
    return JSON.parse(guardado);
  } catch {
    // Un dato antiguo o dañado no debe impedir que Angular arranque.
    sessionStorage.removeItem(clave);
    return valorInicial;
  }
}
