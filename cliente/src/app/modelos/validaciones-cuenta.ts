import { Validators } from '@angular/forms';

export const validarNombre = [Validators.required, Validators.pattern(/\S/)];
export const validarCorreo = [
  Validators.required,
  Validators.email,
  Validators.pattern(/@[^\s@]+\.[^\s@]+$/),
];
export const validarClave = [Validators.required, Validators.minLength(6)];
