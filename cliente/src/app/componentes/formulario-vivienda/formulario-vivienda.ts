import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulario-vivienda',
  styleUrl: './formulario-vivienda.scss',
  templateUrl: './formulario-vivienda.html',
})
export class FormularioVivienda {
  formulario = new FormGroup({
    titulo: new FormControl('', Validators.required),
    ciudad: new FormControl('', Validators.required),
    precioPorNoche: new FormControl<number | null>(null, [
    Validators.required,
    Validators.min(0.01)
    ])
  })

  guardar(): void {
    if (this.formulario.invalid) {
      return;
    }

    console.log(this.formulario.getRawValue());
  }
}
