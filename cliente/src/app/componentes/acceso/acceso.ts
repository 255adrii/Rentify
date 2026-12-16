import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { SesionService } from '../../servicios/sesion';

@Component({
  selector: 'app-acceso',
  imports: [RouterOutlet],
  templateUrl: './acceso.html',
  styleUrl: './acceso.scss',
})
export class Acceso {
  private router = inject(Router);
  sesion = inject(SesionService);
  soloAdmin = inject(ActivatedRoute).snapshot.data['soloAdmin'] === true;

  ngOnInit() {
    if (!this.sesion.usuario()) {
      this.router.navigate(['/login'], { replaceUrl: true }); //le indica a Angular donde redirigir
    } else if (this.soloAdmin && !this.sesion.esAdmin()) {
      this.router.navigate(['/dashboard'], { replaceUrl: true });
    }
  }
}
