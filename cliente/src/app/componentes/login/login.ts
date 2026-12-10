import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UsuariosService } from '../../servicios/usuarios';
import { SesionService } from '../../servicios/sesion';
import { mensajeError } from '../../servicios/mensaje-error';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private usuarios = inject(UsuariosService);
  private sesion = inject(SesionService);
  private router = inject(Router);
  error = signal('');
  enviando = signal(false);
  formulario = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    clave: ['', Validators.required],
  });

  entrar() {
    this.formulario.markAllAsTouched();
    if (this.formulario.invalid || this.enviando()) return;
    const { email, clave } = this.formulario.getRawValue();
    this.enviando.set(true);
    this.error.set('');
    this.usuarios.login(email, clave).subscribe({
      next: (usuario) => {
        this.sesion.guardar(usuario);
        this.router.navigate(['/dashboard']);
      },
      error: (fallo) => {
        this.enviando.set(false);
        this.error.set(mensajeError(fallo));
      },
    });
  }
}
