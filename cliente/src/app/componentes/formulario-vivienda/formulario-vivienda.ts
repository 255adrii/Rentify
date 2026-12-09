import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { VIVIENDAS } from '../../datos/viviendas';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulario-vivienda',
  styleUrl: './formulario-vivienda.scss',
  templateUrl: './formulario-vivienda.html',
})
export class FormularioVivienda {

  private router = inject(Router);
  private ruta = inject(ActivatedRoute);

  idEdicion = this.ruta.snapshot.paramMap.get('id');

  viviendaAEditar = this.idEdicion === null
    ? undefined
    : VIVIENDAS.find(vivienda => vivienda.id === Number(this.idEdicion));

  formulario = new FormGroup({
    titulo: new FormControl('', Validators.required),
    ciudad: new FormControl('', Validators.required),
    precioPorNoche: new FormControl<number | null>(null, [
    Validators.required,
    Validators.min(0.01)
    ])
  })

  ngOnInit(): void {
    if (this.viviendaAEditar) {
      this.formulario.patchValue({
        titulo: this.viviendaAEditar.titulo,
        ciudad: this.viviendaAEditar.ciudad,
        precioPorNoche: this.viviendaAEditar.precioPorNoche,
      });
    }
  }

  guardar(): void {
    if (this.formulario.invalid) {
      return;
    }

    const {titulo, ciudad, precioPorNoche} = this.formulario.getRawValue();     //recoge el objeto del formulario

    if(titulo === null || ciudad === null || precioPorNoche === null){
      return
    }

    if (this.idEdicion !== null) {
      if (!this.viviendaAEditar) {
        return;
      }

      this.viviendaAEditar.titulo = titulo;
      this.viviendaAEditar.ciudad = ciudad;
      this.viviendaAEditar.precioPorNoche = precioPorNoche;

      this.router.navigate(['/']);
      return;
  }

    const ids = VIVIENDAS.map(vivienda => vivienda.id);       //array de ids de viviendas
    const id = Math.max(0, ...ids) + 1;             // la nueva vivienda sera la mas grande de los ids de vivienda mas 1

    VIVIENDAS.push({ id, titulo, ciudad, precioPorNoche });       // añade la vivienda al array 

    this.router.navigate(['/']);          //lleva a la ruta / donde se encuentra el catalogo

  }
}
