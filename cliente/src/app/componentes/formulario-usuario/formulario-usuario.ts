import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Rol } from '../../modelos/usuario';
import { validarNombre, validarCorreo, validarClave } from '../../modelos/validaciones-cuenta';
import { UsuariosService } from '../../servicios/usuarios';
import { SesionService } from '../../servicios/sesion';
import { mensajeError } from '../../servicios/mensaje-error';

@Component({
  selector: 'app-formulario-usuario',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './formulario-usuario.html',
  styleUrl: './formulario-usuario.scss',
})
export class FormularioUsuario {
  private servicio = inject(UsuariosService);
  private sesion = inject(SesionService);
  private ruta = inject(ActivatedRoute);
  private router = inject(Router);
  miPerfil = this.ruta.snapshot.data['miPerfil'] === true;
  id: number | null = null;
  listo = signal(false);
  enviando = signal(false);
  error = signal('');
  formulario = inject(FormBuilder).nonNullable.group({
    nombre: ['', validarNombre],
    email: ['', validarCorreo],
    rol: ['normal' as Rol, Validators.required],
    clave: ['', validarClave],
  });

  get titulo() {
    if (this.miPerfil) return 'Mi perfil';
    return this.id === null ? 'Añadir usuario' : 'Editar usuario';
  }

  ngOnInit() {
    if (this.miPerfil) {
      const usuario = this.sesion.usuario();
      if (usuario) this.cargarUsuario(usuario.id);
      return;
    }
    this.ruta.paramMap.subscribe((params) => {
      const id = params.get('id');
      this.cargarUsuario(id === null ? null : Number(id));
    });
  }

  private cargarUsuario(id: number | null) {
    this.id = id;
    this.error.set('');
    this.listo.set(id === null);
    if (id === null) return;
    if (!Number.isInteger(id) || id < 1) {
      this.error.set('Usuario no encontrado.');
      return;
    }
    this.formulario.controls.clave.disable();
    this.servicio.obtener(id).subscribe({
      next: (usuario) => {
        if (this.id !== id) return;
        this.formulario.patchValue(usuario);
        this.listo.set(true);
      },
      error: (fallo) => {
        if (this.id === id) this.error.set(mensajeError(fallo));
      },
    });
  }

  private enviarDatos() {
    const datos = this.formulario.getRawValue();
    if (this.id === null) return this.servicio.crear(datos);

    const { nombre, email, rol } = datos;
    if (this.miPerfil) return this.servicio.editar(this.id, { nombre, email });
    return this.servicio.editar(this.id, { nombre, email, rol });
  }

  guardar() {
    if (!this.listo() || this.formulario.invalid || this.enviando()) return;
    this.enviando.set(true);
    this.enviarDatos().subscribe({
      next: (usuario) => {
        if (usuario.id === this.sesion.usuario()?.id) this.sesion.guardar(usuario);
        if (this.miPerfil || !this.sesion.esAdmin()) {
          this.router.navigate(['/dashboard']);
        } else {
          this.router.navigate(['/admin/usuarios']);
        }
      },
      error: (fallo) => {
        this.enviando.set(false);
        this.error.set(mensajeError(fallo));
      },
    });
  }
}
