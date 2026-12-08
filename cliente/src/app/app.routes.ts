import { Routes } from '@angular/router';
import { DetalleVivienda } from './componentes/detalle-vivienda/detalle-vivienda';

export const routes: Routes = [
    {path: 'viviendas/:id', component: DetalleVivienda}
];
