import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FichaVivienda } from './ficha-vivienda';

describe('FichaVivienda', () => {
  let component: FichaVivienda;
  let fixture: ComponentFixture<FichaVivienda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FichaVivienda],
    }).compileComponents();

    fixture = TestBed.createComponent(FichaVivienda);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
