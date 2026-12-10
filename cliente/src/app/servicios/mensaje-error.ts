import { HttpErrorResponse } from '@angular/common/http';

export function mensajeError(error: HttpErrorResponse): string {
  return (
    error.error?.mensaje ??
    'No se ha podido completar la petición. Comprueba que la API está en marcha.'
  );
}
