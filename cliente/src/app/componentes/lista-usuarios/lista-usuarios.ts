import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Usuario } from '../../modelos/usuario';
import { UsuariosService } from '../../servicios/usuarios';
import { SesionService } from '../../servicios/sesion';
import { mensajeError } from '../../servicios/mensaje-error';

@Component({
  selector: 'app-lista-usuarios',
  imports: [RouterLink],
  templateUrl: './lista-usuarios.html',
  styleUrl: './lista-usuarios.scss',
})
export class ListaUsuarios {
  private servicio = inject(UsuariosService);
  sesion = inject(SesionService);
  usuarios = signal<Usuario[]>([]);
  error = signal('');

  ngOnInit() {
    this.servicio.listar().subscribe({
      next: (lista) => this.usuarios.set(lista),
      error: (fallo) => this.error.set(mensajeError(fallo)),
    });
  }

  eliminar(id: number) {
    if (!window.confirm('¿Quieres eliminar este usuario?')) return;
    this.servicio.eliminar(id).subscribe({
      next: () => {
        this.usuarios.update((lista) => lista.filter((usuario) => usuario.id !== id));
        this.error.set('');
      },
      error: (fallo) => this.error.set(mensajeError(fallo)),
    });
  }
}
