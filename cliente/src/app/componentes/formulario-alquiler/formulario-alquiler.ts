import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Usuario } from '../../modelos/usuario';
import { Vivienda } from '../../modelos/vivienda';
import { AlquileresService } from '../../servicios/alquileres';
import { CarritoService } from '../../servicios/carrito';
import { SesionService } from '../../servicios/sesion';
import { UsuariosService } from '../../servicios/usuarios';
import { ViviendasService } from '../../servicios/viviendas';
import { mensajeError } from '../../servicios/mensaje-error';

@Component({
  selector: 'app-formulario-alquiler',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './formulario-alquiler.html',
})
export class FormularioAlquiler {
  private alquileres = inject(AlquileresService);
  private casas = inject(ViviendasService);
  private cuentas = inject(UsuariosService);
  private carrito = inject(CarritoService);
  private ruta = inject(ActivatedRoute);
  private router = inject(Router);
  sesion = inject(SesionService);
  idEdicion = this.ruta.snapshot.paramMap.get('id');
  viviendas = signal<Vivienda[] | null>(null);
  usuarios = signal<Usuario[] | null>(null);
  listo = signal(false);
  enviando = signal(false);
  error = signal('');
  formulario = inject(FormBuilder).nonNullable.group({
    usuarioId: [0, Validators.min(1)],
    viviendaId: [0, Validators.min(1)],
    entrada: ['', Validators.required],
    salida: ['', Validators.required],
  });

  ngOnInit() {
    const usuario = this.sesion.usuario();
    if (!usuario) return;
    this.cargarViviendas();
    if (this.sesion.esAdmin()) {
      this.cuentas.listar().subscribe({
        next: (usuarios) => this.usuarios.set(usuarios),
        error: (fallo) => this.error.set(mensajeError(fallo)),
      });
    } else {
      this.usuarios.set([usuario]);
    }

    if (this.idEdicion === null) {
      this.formulario.controls.usuarioId.setValue(usuario.id);
      this.listo.set(true);
      return;
    }

    this.alquileres.obtener(Number(this.idEdicion)).subscribe({
      next: (alquiler) => {
        if (!this.sesion.esAdmin() && alquiler.usuarioId !== usuario.id) {
          this.error.set('Solo puedes editar tus alquileres.');
          return;
        }
        this.formulario.patchValue(alquiler);
        this.listo.set(true);
      },
      error: (fallo) => this.error.set(mensajeError(fallo)),
    });
  }

  private cargarViviendas() {
    this.casas.listar().subscribe({
      next: (viviendas) => {
        this.viviendas.set(viviendas);
        const idCarrito = Number(this.ruta.snapshot.queryParamMap.get('vivienda'));
        if (this.idEdicion === null && viviendas.some((casa) => casa.id === idCarrito)) {
          this.formulario.controls.viviendaId.setValue(idCarrito);
        }
      },
      error: (fallo) => this.error.set(mensajeError(fallo)),
    });
  }

  guardar() {
    if (!this.listo() || this.formulario.invalid || this.enviando()) return;
    const datos = this.formulario.getRawValue();
    if (datos.salida <= datos.entrada) {
      this.error.set('La salida debe ser posterior a la entrada.');
      return;
    }
    const peticion =
      this.idEdicion === null
        ? this.alquileres.crear(datos)
        : this.alquileres.editar(Number(this.idEdicion), datos);
    this.enviando.set(true);
    peticion.subscribe({
      next: (alquiler) => {
        if (this.idEdicion === null && alquiler.usuarioId === this.sesion.usuario()?.id) {
          this.carrito.quitar(alquiler.viviendaId);
        }
        this.router.navigate(['/alquileres']);
      },
      error: (fallo) => {
        this.enviando.set(false);
        this.error.set(mensajeError(fallo));
      },
    });
  }
}
