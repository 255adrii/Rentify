import { Routes } from '@angular/router';
import { AreaAdmin } from './componentes/acceso/area-admin';
import { AreaPrivada } from './componentes/acceso/area-privada';
import { Administracion } from './componentes/administracion/administracion';
import { Carrito } from './componentes/carrito/carrito';
import { Catalogo } from './componentes/catalogo/catalogo';
import { Dashboard } from './componentes/dashboard/dashboard';
import { DetalleVivienda } from './componentes/detalle-vivienda/detalle-vivienda';
import { FormularioAlquiler } from './componentes/formulario-alquiler/formulario-alquiler';
import { FormularioUsuario } from './componentes/formulario-usuario/formulario-usuario';
import { FormularioVivienda } from './componentes/formulario-vivienda/formulario-vivienda';
import { ListaAlquileres } from './componentes/lista-alquileres/lista-alquileres';
import { ListaUsuarios } from './componentes/lista-usuarios/lista-usuarios';
import { Login } from './componentes/login/login';
import { Registro } from './componentes/registro/registro';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  {
    path: '',
    component: AreaPrivada,
    children: [
      { path: '', pathMatch: 'full', component: Catalogo },
      { path: 'dashboard', component: Dashboard },
      { path: 'perfil', component: FormularioUsuario, data: { miPerfil: true } },
      { path: 'carrito', component: Carrito },
      { path: 'alquileres', component: ListaAlquileres },
      { path: 'alquileres/nuevo', component: FormularioAlquiler },
      { path: 'alquileres/:id/editar', component: FormularioAlquiler },
      {
        path: '',
        component: AreaAdmin,
        children: [
          { path: 'admin', component: Administracion },
          { path: 'admin/usuarios', component: ListaUsuarios },
          { path: 'admin/usuarios/nuevo', component: FormularioUsuario },
          { path: 'admin/usuarios/:id/editar', component: FormularioUsuario },
          { path: 'viviendas/nueva', component: FormularioVivienda },
          { path: 'viviendas/:id/editar', component: FormularioVivienda },
        ],
      },
      { path: 'viviendas/:id', component: DetalleVivienda },
    ],
  },
  { path: '**', redirectTo: '' },
];
