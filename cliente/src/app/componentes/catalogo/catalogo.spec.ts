import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Catalogo } from './catalogo';

describe('Catálogo', () => {
  it('filtra desde el componente hijo y ordena por precio sin cambiar los datos originales', async () => {
    TestBed.configureTestingModule({
      imports: [Catalogo],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    const vista = TestBed.createComponent(Catalogo);
    vista.detectChanges();
    TestBed.inject(HttpTestingController)
      .expectOne('/api/viviendas')
      .flush([
        { id: 1, titulo: 'Casa A', ciudad: 'Zamora', precioPorNoche: 95 },
        { id: 2, titulo: 'Casa B', ciudad: 'Zamora', precioPorNoche: 80 },
        { id: 3, titulo: 'Piso', ciudad: 'Madrid', precioPorNoche: 70 },
      ]);
    await vista.whenStable();
    const raiz = vista.nativeElement as HTMLElement;
    const busqueda = raiz.querySelector('input')!;
    busqueda.value = 'ZAMORA';
    busqueda.dispatchEvent(new Event('input'));
    const orden = raiz.querySelector('select')!;
    orden.value = 'menor';
    orden.dispatchEvent(new Event('change'));
    await vista.whenStable();
    const titulos = Array.from(raiz.querySelectorAll('article h3'), (h) => h.textContent);
    expect(titulos).toEqual(['Casa B', 'Casa A']);
    expect(vista.componentInstance.viviendas()?.length).toBe(3);
  });
});
