import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { SesionService } from './servicios/sesion';

describe('Navegación de Rentify', () => {
  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('muestra el login sin menú al abrir una ruta privada sin sesión', async () => {
    const vista = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/admin');
    await vista.whenStable();
    expect(vista.nativeElement.querySelector('h1').textContent).toBe('Rentify');
    expect(vista.nativeElement.querySelector('app-login')).toBeTruthy();
    expect(vista.nativeElement.querySelector('nav')).toBeNull();
    expect(vista.nativeElement.querySelector('app-administracion')).toBeNull();
  });

  it('distingue el perfil normal del administrador aunque se escriba la URL', async () => {
    const sesion = TestBed.inject(SesionService);
    const usuario = { id: 2, nombre: 'Ana', email: 'ana@example.test', rol: 'normal' as const };
    sesion.guardar(usuario);
    const vista = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/admin');
    await vista.whenStable();
    expect(vista.nativeElement.textContent).toContain('requiere el perfil de administrador');
    expect(vista.nativeElement.querySelector('nav a[href="/admin"]')).toBeNull();

    sesion.guardar({ ...usuario, rol: 'admin' });
    await vista.whenStable();
    expect(vista.nativeElement.querySelector('app-administracion')).toBeTruthy();
    expect(vista.nativeElement.querySelector('nav a[href="/admin"]')).toBeTruthy();
  });
});
