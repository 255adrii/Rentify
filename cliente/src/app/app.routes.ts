import { FormularioVivienda } from './componentes/formulario-vivienda/formulario-vivienda';
import { Routes } from '@angular/router';
import { Catalogo } from './componentes/catalogo/catalogo';
import { DetalleVivienda } from './componentes/detalle-vivienda/detalle-vivienda';


export const routes: Routes = [
    {path: 'viviendas/nueva', component: FormularioVivienda},
    {path: '', component: Catalogo},
    {path: 'viviendas/:id', component: DetalleVivienda},
    {path: 'viviendas/:id/editar', component: FormularioVivienda},
];
