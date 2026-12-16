import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { SesionService } from './servicios/sesion';
import { CarritoService } from './servicios/carrito';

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
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/viviendas/1');
    await vista.whenStable();
    expect(router.url).toBe('/login');
    expect(vista.nativeElement.querySelector('h1').textContent).toBe('Rentify');
    expect(vista.nativeElement.querySelector('app-login')).toBeTruthy();
    expect(vista.nativeElement.querySelector('nav')).toBeNull();
    TestBed.inject(HttpTestingController).expectNone('/api/viviendas/1');

    await router.navigateByUrl('/admin');
    await vista.whenStable();
    expect(router.url).toBe('/login');
  });

  it('abre el login si los datos guardados de sesión y carrito están dañados', async () => {
    sessionStorage.setItem('rentify.usuario', '{');
    sessionStorage.setItem('rentify.carrito', '[');
    const vista = TestBed.createComponent(App);

    const router = TestBed.inject(Router);
    await router.navigateByUrl('/dashboard');
    await vista.whenStable();

    expect(router.url).toBe('/login');
    expect(TestBed.inject(CarritoService).cantidad()).toBe(0);
  });

  it('actualiza la vivienda al cambiar el enlace del carrito sin salir del formulario', async () => {
    TestBed.inject(SesionService).guardar({
      id: 2,
      nombre: 'Ana',
      email: 'ana@example.test',
      rol: 'normal',
    });
    const vista = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const http = TestBed.inject(HttpTestingController);

    vista.detectChanges();
    await router.navigateByUrl('/alquileres/nuevo?vivienda=1');
    vista.detectChanges();
    http.expectOne('/api/viviendas').flush([
      { id: 1, titulo: 'Primera vivienda', ciudad: 'Zamora', precioPorNoche: 80 },
      { id: 2, titulo: 'Segunda vivienda', ciudad: 'Madrid', precioPorNoche: 95 },
    ]);
    await vista.whenStable();

    const selector: HTMLSelectElement = vista.nativeElement.querySelector(
      'select[formControlName="viviendaId"]',
    );
    expect(selector.selectedOptions[0].textContent).toContain('Primera vivienda');

    await router.navigateByUrl('/alquileres/nuevo?vivienda=2');
    await vista.whenStable();
    expect(selector.selectedOptions[0].textContent).toContain('Segunda vivienda');
    http.verify();
  });

  it('distingue el perfil normal del administrador aunque se escriba la URL', async () => {
    const sesion = TestBed.inject(SesionService);
    const usuario = { id: 2, nombre: 'Ana', email: 'ana@example.test', rol: 'normal' as const };
    sesion.guardar(usuario);
    const vista = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/admin');
    await vista.whenStable();
    expect(router.url).toBe('/dashboard');
    expect(vista.nativeElement.querySelector('app-dashboard')).toBeTruthy();
    expect(vista.nativeElement.querySelector('nav a[href="/admin"]')).toBeNull();

    await router.navigateByUrl('/viviendas/1/editar');
    await vista.whenStable();
    expect(router.url).toBe('/dashboard');
    TestBed.inject(HttpTestingController).expectNone('/api/viviendas/1');

    sesion.guardar({ ...usuario, rol: 'admin' });
    await router.navigateByUrl('/admin');
    await vista.whenStable();
    expect(router.url).toBe('/admin');
    expect(vista.nativeElement.querySelector('app-administracion')).toBeTruthy();
    expect(vista.nativeElement.querySelector('nav a[href="/admin"]')).toBeTruthy();

    await router.navigateByUrl('/viviendas/nueva');
    await vista.whenStable();
    expect(router.url).toBe('/viviendas/nueva');
    expect(vista.nativeElement.querySelector('app-formulario-vivienda')).toBeTruthy();
    TestBed.inject(HttpTestingController).expectNone('/api/viviendas/NaN');
  });

  it('entrega el id de la URL al detalle para un usuario con sesión', async () => {
    TestBed.inject(SesionService).guardar({
      id: 2,
      nombre: 'Ana',
      email: 'ana@example.test',
      rol: 'normal',
    });
    const vista = TestBed.createComponent(App);
    vista.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/viviendas/1');
    vista.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    http.expectOne({ method: 'GET', url: '/api/viviendas/1' }).flush({
      id: 1,
      titulo: 'Casa en Zamora',
      ciudad: 'Zamora',
      precioPorNoche: 80,
    });
    await vista.whenStable();
    const titulo = vista.nativeElement.querySelector('app-detalle-vivienda h2');
    expect(titulo?.textContent).toContain('Casa en Zamora');
    http.verify();
  });

  it('carga y modifica la segunda vivienda al cambiar el id en la ruta de edición', async () => {
    TestBed.inject(SesionService).guardar({
      id: 1,
      nombre: 'Admin',
      email: 'admin@example.test',
      rol: 'admin',
    });
    const vista = TestBed.createComponent(App);
    vista.detectChanges();
    const router = TestBed.inject(Router);
    const http = TestBed.inject(HttpTestingController);

    await router.navigateByUrl('/viviendas/1/editar');
    vista.detectChanges();
    http.expectOne({ method: 'GET', url: '/api/viviendas/1' }).flush({
      id: 1,
      titulo: 'Primera vivienda',
      ciudad: 'Zamora',
      precioPorNoche: 80,
    });
    await vista.whenStable();

    await router.navigateByUrl('/viviendas/2/editar');
    vista.detectChanges();
    http.expectOne({ method: 'GET', url: '/api/viviendas/2' }).flush({
      id: 2,
      titulo: 'Segunda vivienda',
      ciudad: 'Madrid',
      precioPorNoche: 95,
    });
    await vista.whenStable();

    const titulo = vista.nativeElement.querySelector('input[formControlName="titulo"]');
    expect(titulo.value).toBe('Segunda vivienda');
    vista.nativeElement.querySelector('.formulario button').click();
    const peticion = http.expectOne({ method: 'PUT', url: '/api/viviendas/2' });
    expect(peticion.request.body.titulo).toBe('Segunda vivienda');
    peticion.flush({ id: 2, ...peticion.request.body });
    await vista.whenStable();
    expect(router.url).toBe('/');
    expect(vista.nativeElement.querySelector('app-catalogo')).toBeTruthy();
    http.expectOne({ method: 'GET', url: '/api/viviendas' }).flush([]);
    http.verify();
  });
});
