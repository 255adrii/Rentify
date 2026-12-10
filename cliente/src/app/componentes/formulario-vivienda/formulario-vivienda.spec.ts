import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FormularioVivienda } from './formulario-vivienda';

describe('Formulario de vivienda', () => {
  it('exige un título, una ciudad y un precio positivo antes del alta', () => {
    TestBed.configureTestingModule({
      imports: [FormularioVivienda],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    const vista = TestBed.createComponent(FormularioVivienda);
    vista.detectChanges();
    const componente = vista.componentInstance;
    const http = TestBed.inject(HttpTestingController);
    componente.guardar();
    http.expectNone('/api/viviendas');
    componente.formulario.setValue({
      titulo: 'Casa del río',
      ciudad: 'Zamora',
      precioPorNoche: 70,
    });
    componente.guardar();
    const peticion = http.expectOne('/api/viviendas');
    expect(peticion.request.method).toBe('POST');
    expect(peticion.request.body.precioPorNoche).toBe(70);
    peticion.flush({ id: 3, ...peticion.request.body });
    http.verify();
  });
});
