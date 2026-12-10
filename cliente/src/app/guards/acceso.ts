import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SesionService } from '../servicios/sesion';

export const requiereSesion: CanActivateFn = () => {
  const sesion = inject(SesionService);
  if (sesion.usuario()) return true;
  return inject(Router).createUrlTree(['/login']);
};

// En las rutas de administración se comprueba primero requiereSesion.
export const requiereAdministrador: CanActivateFn = () => {
  const sesion = inject(SesionService);
  if (sesion.esAdmin()) return true;
  return inject(Router).createUrlTree(['/dashboard']);
};
