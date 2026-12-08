import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalleVivienda } from './detalle-vivienda';

describe('DetalleVivienda', () => {
  let component: DetalleVivienda;
  let fixture: ComponentFixture<DetalleVivienda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleVivienda],
    }).compileComponents();

    fixture = TestBed.createComponent(DetalleVivienda);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
