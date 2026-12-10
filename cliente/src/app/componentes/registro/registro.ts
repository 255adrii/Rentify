import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UsuariosService } from '../../servicios/usuarios';
import { validarNombre, validarCorreo, validarClave } from '../../modelos/validaciones-cuenta';
import { mensajeError } from '../../servicios/mensaje-error';

@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.scss',
})
export class Registro {
  private usuarios = inject(UsuariosService);
  private router = inject(Router);
  error = signal('');
  enviando = signal(false);
  formulario = inject(FormBuilder).nonNullable.group({
    nombre: ['', validarNombre],
    email: ['', validarCorreo],
    clave: ['', validarClave],
  });

  registrar() {
    this.formulario.markAllAsTouched();
    if (this.formulario.invalid || this.enviando()) return;
    this.enviando.set(true);
    this.error.set('');
    this.usuarios.registrar(this.formulario.getRawValue()).subscribe({
      next: () => this.router.navigate(['/login']),
      error: (fallo) => {
        this.enviando.set(false);
        this.error.set(mensajeError(fallo));
      },
    });
  }
}
