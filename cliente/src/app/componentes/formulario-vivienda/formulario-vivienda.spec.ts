import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioVivienda } from './formulario-vivienda';

describe('FormularioVivienda', () => {
  let component: FormularioVivienda;
  let fixture: ComponentFixture<FormularioVivienda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioVivienda],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioVivienda);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
