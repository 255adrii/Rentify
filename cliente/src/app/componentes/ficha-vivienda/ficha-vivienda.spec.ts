import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CarritoService } from '../../servicios/carrito';
import { FichaVivienda } from './ficha-vivienda';

describe('Ficha de vivienda', () => {
  it('añade y quita la vivienda del carrito compartido', async () => {
    sessionStorage.clear();
    TestBed.configureTestingModule({ imports: [FichaVivienda], providers: [provideRouter([])] });
    const vista = TestBed.createComponent(FichaVivienda);
    vista.componentRef.setInput('vivienda', {
      id: 1,
      titulo: 'Casa',
      ciudad: 'Zamora',
      precioPorNoche: 80,
    });
    await vista.whenStable();
    const carrito = TestBed.inject(CarritoService);
    vista.nativeElement.querySelector('button').click();
    await vista.whenStable();
    expect(carrito.cantidad()).toBe(1);
    expect(vista.nativeElement.textContent).toContain('Quitar del carrito');
    vista.nativeElement.querySelector('button').click();
    expect(carrito.cantidad()).toBe(0);
  });
});
