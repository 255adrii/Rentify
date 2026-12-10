import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ViviendasService } from '../../servicios/viviendas';
import { mensajeError } from '../../servicios/mensaje-error';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-formulario-vivienda',
  styleUrl: './formulario-vivienda.scss',
  templateUrl: './formulario-vivienda.html',
})
export class FormularioVivienda {
  private servicio = inject(ViviendasService);
  private router = inject(Router);
  private ruta = inject(ActivatedRoute);
  idEdicion: string | null = null;
  listo = signal(false);
  enviando = signal(false);
  error = signal('');
  formulario = inject(FormBuilder).nonNullable.group({
    titulo: ['', [Validators.required, Validators.pattern(/\S/)]],
    ciudad: ['', [Validators.required, Validators.pattern(/\S/)]],
    precioPorNoche: [0, [Validators.required, Validators.min(0.01)]],
  });

  ngOnInit() {
    this.ruta.paramMap.subscribe((params) => this.cargarVivienda(params.get('id')));
  }

  private cargarVivienda(id: string | null) {
    this.idEdicion = id;
    this.error.set('');
    this.listo.set(id === null);
    if (id !== null) {
      this.servicio.obtener(Number(id)).subscribe({
        next: (casa) => {
          if (id !== this.idEdicion) return;
          this.formulario.patchValue(casa);
          this.listo.set(true);
        },
        error: (fallo) => {
          if (id === this.idEdicion) this.error.set(mensajeError(fallo));
        },
      });
    }
  }

  guardar() {
    if (!this.listo() || this.formulario.invalid || this.enviando()) return;
    const datos = this.formulario.getRawValue(); //recoge el objeto del formulario
    /* En la primera versión, el alta se hacía en memoria:
       const ids = VIVIENDAS.map(vivienda => vivienda.id); //array de ids de viviendas
       const id = Math.max(0, ...ids) + 1; // la nueva vivienda sera la mas grande de los ids de vivienda mas 1
       VIVIENDAS.push({ id, titulo, ciudad, precioPorNoche }); // añade la vivienda al array
       Ahora el servicio envía los datos a la API y SQLite asigna el id.
    */
    const peticion =
      this.idEdicion === null
        ? this.servicio.crear(datos)
        : this.servicio.editar(Number(this.idEdicion), datos);
    this.enviando.set(true);
    peticion.subscribe({
      next: () => this.router.navigate(['/']), //lleva a la ruta / donde se encuentra el catalogo
      error: (fallo) => {
        this.enviando.set(false);
        this.error.set(mensajeError(fallo));
      },
    });
  }
}
