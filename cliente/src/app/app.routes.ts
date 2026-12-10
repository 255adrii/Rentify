import { Routes } from '@angular/router';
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
import { requiereAdministrador, requiereSesion } from './guards/acceso';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  { path: '', pathMatch: 'full', component: Catalogo, canActivate: [requiereSesion] },
  { path: 'dashboard', component: Dashboard, canActivate: [requiereSesion] },
  { path: 'perfil', component: FormularioUsuario, canActivate: [requiereSesion], data: { miPerfil: true },},
  { path: 'carrito', component: Carrito, canActivate: [requiereSesion] },
  { path: 'alquileres', component: ListaAlquileres, canActivate: [requiereSesion] },
  { path: 'alquileres/nuevo', component: FormularioAlquiler, canActivate: [requiereSesion] },
  {
    path: 'alquileres/:id/editar',
    component: FormularioAlquiler,
    canActivate: [requiereSesion],
  },
  {
    path: 'viviendas/nueva',
    component: FormularioVivienda,
    canActivate: [requiereSesion, requiereAdministrador],
  },
  {
    path: 'viviendas/:id/editar',
    component: FormularioVivienda,
    canActivate: [requiereSesion, requiereAdministrador],
  },
  { path: 'viviendas/:id', component: DetalleVivienda, canActivate: [requiereSesion] },
  { path: 'admin', component: Administracion, canActivate: [requiereSesion, requiereAdministrador] },
  {
    path: 'admin/usuarios',
    component: ListaUsuarios,
    canActivate: [requiereSesion, requiereAdministrador],
  },
  {
    path: 'admin/usuarios/nuevo',
    component: FormularioUsuario,
    canActivate: [requiereSesion, requiereAdministrador],
  },
  {
    path: 'admin/usuarios/:id/editar',
    component: FormularioUsuario,
    canActivate: [requiereSesion, requiereAdministrador],
  },
  { path: '**', redirectTo: '' },
];
