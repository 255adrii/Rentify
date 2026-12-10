import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { DetalleVivienda } from './detalle-vivienda';

describe('Detalle de vivienda', () => {
  it('lee el id de la URL y muestra el resultado de la API', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'viviendas/:id', component: DetalleVivienda }], withComponentInputBinding()),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    const navegador = await RouterTestingHarness.create();
    await navegador.navigateByUrl('/viviendas/7');
    const http = TestBed.inject(HttpTestingController);
    http
      .expectOne('/api/viviendas/7')
      .flush({ id: 7, titulo: 'Casa del río', ciudad: 'Zamora', precioPorNoche: 80 });
    navegador.detectChanges();
    expect(navegador.routeNativeElement?.textContent).toContain('Casa del río');

    await navegador.navigateByUrl('/viviendas/8');
    http
      .expectOne('/api/viviendas/8')
      .flush({ mensaje: 'Vivienda no encontrada.' }, { status: 404, statusText: 'Not Found' });
    navegador.detectChanges();
    expect(navegador.routeNativeElement?.textContent).toContain('Vivienda no encontrada.');
    http.verify();
  });
});
