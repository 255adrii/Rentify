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
  styleUrl: './formulario-alquiler.scss',
})
export class FormularioAlquiler {
  private alquileres = inject(AlquileresService);
  private servicioViviendas = inject(ViviendasService);
  private servicioUsuarios = inject(UsuariosService);
  private carrito = inject(CarritoService);
  private ruta = inject(ActivatedRoute);
  private router = inject(Router);
  sesion = inject(SesionService);
  idEdicion: string | null = null;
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
    this.formulario.controls.usuarioId.setValue(usuario.id);
    this.cargarViviendas();
    this.cargarClientes(usuario);
    this.ruta.paramMap.subscribe((params) => this.cargarAlquiler(params.get('id'), usuario.id));
    this.ruta.queryParamMap.subscribe(() => this.seleccionarViviendaDelCarrito());
  }

  private cargarClientes(usuario: Usuario) {
    if (!this.sesion.esAdmin()) {
      this.usuarios.set([usuario]);
      return;
    }

    this.servicioUsuarios.listar().subscribe({
      next: (usuarios) => this.usuarios.set(usuarios),
      error: (fallo) => this.error.set(mensajeError(fallo)),
    });
  }

  private cargarAlquiler(id: string | null, usuarioId: number) {
    this.idEdicion = id;
    this.error.set('');
    this.listo.set(id === null);
    if (id === null) return;

    this.alquileres.obtener(Number(id)).subscribe({
      next: (alquiler) => {
        if (id !== this.idEdicion) return;
        if (!this.sesion.esAdmin() && alquiler.usuarioId !== usuarioId) {
          this.error.set('Solo puedes editar tus alquileres.');
          return;
        }
        this.formulario.patchValue(alquiler);
        this.listo.set(true);
      },
      error: (fallo) => {
        if (id === this.idEdicion) this.error.set(mensajeError(fallo));
      },
    });
  }

  private cargarViviendas() {
    this.servicioViviendas.listar().subscribe({
      next: (viviendas) => {
        this.viviendas.set(viviendas);
        this.seleccionarViviendaDelCarrito();
      },
      error: (fallo) => this.error.set(mensajeError(fallo)),
    });
  }

  private seleccionarViviendaDelCarrito() {
    if (this.idEdicion !== null) return;
    const id = Number(this.ruta.snapshot.queryParamMap.get('vivienda'));
    const vivienda = this.viviendas()?.find((vivienda) => vivienda.id === id);
    this.formulario.controls.viviendaId.setValue(vivienda?.id ?? 0);
  }

  guardar() {
    if (!this.listo() || this.formulario.invalid || this.enviando()) return;
    const datos = this.formulario.getRawValue();
    if (datos.salida <= datos.entrada) {
      this.error.set('La salida debe ser posterior a la entrada.');
      return;
    }
    const nuevo = this.idEdicion === null;
    const peticion = nuevo
      ? this.alquileres.crear(datos)
      : this.alquileres.editar(Number(this.idEdicion), datos);
    this.enviando.set(true);
    peticion.subscribe({
      next: (alquiler) => {
        if (nuevo && alquiler.usuarioId === this.sesion.usuario()?.id) {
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
